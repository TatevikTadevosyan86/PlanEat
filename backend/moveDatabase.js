// Temporary single-instance cutover. No public migration endpoint.
const assert = require('node:assert/strict')
const {isDeepStrictEqual} = require('node:util')
const names = ['users','ingredients','recipes','mealplans','loginattempts',
  'matknytpushkeys','matknytphotos','matknytowners','matknytpushdevices',
  'matknytcatalogs','matknytfamilies','matknytfoods','matknytstates']
const control = db => db.collection('matknyt_cutover')
const id = 'split-v1'
const signature = ({v,ns,key,...options}) => ({key:Object.entries(key),options})

async function prepare(client) {
  const src=client.db('test'), dst=client.db('matknyt')
  const present=await dst.listCollections().toArray()
  assert.equal(present.length,0,'Destination must be empty')
  const info=await src.listCollections().toArray()
  for(const name of names){
    const meta=info.find(x=>x.name===name)
    assert.equal(meta?.type,'collection')
    const col=await dst.createCollection(name,meta.options)
    const indexes=await src.collection(name).indexes()
    const defs=indexes.filter(i=>i.name!=='_id_').map(({v,ns,...def})=>def)
    if(defs.length)await col.createIndexes(defs)
  }
  await verifySchema(client)
  await control(dst).insertOne({_id:id,state:'prepared'})
}
async function verifySchema(client){
  const src=client.db('test'), dst=client.db('matknyt')
  const [a,b]=await Promise.all([src.listCollections().toArray(),dst.listCollections().toArray()])
  assert(b.every(c=>names.includes(c.name)||c.name==='matknyt_cutover'))
  await Promise.all(names.map(async name=>{
    const x=a.find(c=>c.name===name),y=b.find(c=>c.name===name)
    assert(x&&y&&x.type==='collection'&&y.type==='collection')
    assert.deepEqual(x.options,y.options)
    const [before,after]=await Promise.all([src.collection(name).indexes(),dst.collection(name).indexes()])
    assert(before.length===after.length&&before.every(i=>after.some(j=>isDeepStrictEqual(signature(i),signature(j)))))
  }))
}
async function copy(client){
  const src=client.db('test'),dst=client.db('matknyt')
  const session=client.startSession()
  try{
    await session.withTransaction(async()=>{
      const opt={session}
      const claimed=await control(dst).updateOne({_id:id,state:'armed'},{$set:{state:'copying'}},opt)
      assert.equal(claimed.modifiedCount,1)
      const ids=await src.collection('users').distinct('_id',{},opt)
      assert.equal(await src.collection('snippets').findOne({createdBy:{$in:ids}},{session,projection:{_id:1}}),null)
      const counts={}
      for(const name of names){
        const from=src.collection(name),to=dst.collection(name)
        const docs=await from.find({},{session,promoteValues:false}).sort({_id:1}).toArray()
        if(name==='users')assert(docs.every(u=>!('username' in u)&&typeof u.name==='string'&&typeof u.email==='string'))
        if(name==='matknytcatalogs')assert(docs.some(d=>d._id==='sv'&&d.recipes?.length))
        if(docs.length)await to.insertMany(docs,opt)
        const saved=await to.find({},{session,promoteValues:false}).sort({_id:1}).toArray()
        assert(isDeepStrictEqual(docs,saved),'Copy mismatch')
        counts[name]=saved.length
      }
      await control(dst).updateOne({_id:id,state:'copying'},{$set:{state:'complete',counts,at:new Date()}},opt)
    },{readConcern:{level:'snapshot'},writeConcern:{w:'majority'},timeoutMS:15000})
  }finally{await session.endSession()}
}
module.exports={names,prepare,copy,verifySchema,control,id}
