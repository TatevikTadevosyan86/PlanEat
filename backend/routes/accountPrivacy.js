const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const auth = require('../middleware/auth')
const reserveLogin = require('../middleware/loginAttempts')
const User = require('../models/User')
const Ingredient = require('../models/Ingredient')
const MealPlan = require('../models/MealPlan')

// Always use the authenticated identity. Body fields cannot select an account.
async function reauthenticate(req, res, next) {
  const {password} = req.body || {}
  if (typeof password !== 'string' || !password || bcrypt.truncates(password))
    return res.sendStatus(400)
  const clearAttempts = await reserveLogin(req.user.email, res)
  if (!clearAttempts) return
  const user = await User.findById(req.user.userId)
  if (!user || (user.sessionVersion || 0) !== req.user.sessionVersion)
    return res.sendStatus(401)
  if (!await bcrypt.compare(password, user.password)) return res.sendStatus(403)
  await clearAttempts()
  req.confirmedUser = user
  next()
}
function current(user) {
  const version = user.sessionVersion || 0
  return {_id:user._id, password:user.password,
    sessionVersion:version || {$in:[0,null]}}
}
module.exports = router => {
  router.post('/export',auth,reauthenticate,async (req,res)=>{
    const {_id:id,email,name,emailVerified,createdAt} = req.confirmedUser
    const state = await mongoose.model('MatknytState').findById(id).lean()
    const family = await mongoose.model('MatknytFamily').findOne({members:id}).select('owner').lean()
    res.attachment('matknyt.json').json({
      account:{email,name,emailVerified,createdAt},
      exportedAt:new Date(),
      personal:state ? JSON.parse(state.payload) : null,
      familyRole:family ? (family.owner.equals(id)?'owner':'member') : null,
      ingredients:await Ingredient.find({userId:id}).select('-userId').lean(),
      mealPlans:await MealPlan.find({userId:id}).select('-userId').lean()
    })
  })
  router.post('/logout-all',auth,reauthenticate,async (req,res)=>{
    const result = await User.updateOne(current(req.confirmedUser),{
      $inc:{sessionVersion:1},$unset:{resetHash:1,resetExpires:1}
    })
    if (!result.matchedCount) return res.sendStatus(401)
    await mongoose.model('MatknytPushDevice').deleteMany({userId:req.user.userId})
    res.sendStatus(204)
  })
  router.post('/delete-account',auth,reauthenticate,async (req,res,next)=>{
    if(req.body.confirm !== true) return res.sendStatus(400)
    const account=req.confirmedUser, id=account._id
    const Family=mongoose.model('MatknytFamily')
    // Atlas supports transactions. Never report success after a partial purge.
    try {
      await mongoose.connection.transaction(async session=>{
        const result=await User.deleteOne(current(account),{session})
        if(!result.deletedCount) throw Object.assign(new Error(),{stale:true})
        const family=await Family.findOne({members:id}).session(session)
        if(family){
          const remaining=family.members.filter(member=>!member.equals(id))
          if(!remaining.length) await Family.deleteOne({_id:family._id},{session})
          else {
            const owner=family.owner.equals(id)?remaining[0]:family.owner
            await Family.updateOne({_id:family._id},{
              $set:{members:remaining,owner},$unset:{inviteHash:1,expires:1}
            },{session})
          }
        }
        await mongoose.model('MatknytState').deleteOne({_id:id},{session})
        await Ingredient.deleteMany({userId:id},{session})
        await MealPlan.deleteMany({userId:id},{session})
        await mongoose.model('MatknytPushDevice').deleteMany({userId:id},{session})
        // Keep the unique claim occupied so an old one-time code cannot re-open admin access.
        await mongoose.model('MatknytOwner').updateMany({userId:id},{$unset:{userId:1}},{session})
      },{writeConcern:{w:'majority'}})
      res.sendStatus(204)
    } catch (error) {
      if(error.stale)return res.sendStatus(401)
      if(error.code===20)return res.sendStatus(503)
      next(error)
    }
  })
}
