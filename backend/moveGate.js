const {control,id,copy,verifySchema}=require('./moveDatabase')
let busy=0, hold, checking=false, quietSince=Date.now()
function done(){busy--;quietSince=Date.now()}
async function track(work){
  if(hold)await hold
  busy++
  try{return await work()}finally{done()}
}
async function gate(req,res,next){
  if(hold)await hold
  if(req.destroyed && !req.complete)return
  busy++
  // An aborted response can still have outstanding database work. Do not
  // initiate a migration in this process after an unclean disconnect.
  res.once('finish',done)
  next()
}
async function state(client){
  return (await control(client.db('matknyt')).findOne({_id:id},{readConcern:{level:'majority'}}))?.state
}
function bind(mongoose,dst){
  for(const [name,model] of Object.entries(mongoose.models)){
    model.useConnection(dst)
    mongoose.models[name]=model
  }
}
async function poll(mongoose){
  if(checking || hold || busy || Date.now()-quietSince<1500)return
  checking=true
  const conn=mongoose.connection,client=conn.getClient()
  try{
    if(await state(client)!=='armed')return
    await verifySchema(client)
    if(busy||Date.now()-quietSince<1500)return
    const dst=conn.useDb('matknyt',{useCache:true})
    let release
    hold=new Promise(resolve=>{release=resolve})
    try {
      try{await copy(client)}catch{
        // Fence any uncertain commit before allowing writes on either side.
        await control(client.db('matknyt')).updateOne({_id:id,state:'armed'},{$set:{state:'failed'}},{writeConcern:{w:'majority'}})
        const status=await state(client)
        if(status==='failed'){console.warn('Database move rolled back');return}
        if(status!=='complete')throw Error('Indeterminate cutover')
      }
      bind(mongoose,dst)
      console.log('Database move verified and active')
      return true
    }catch{
      // On an ambiguous connection loss, restart and read the committed marker.
      console.error('Rechecking database selection at startup')
      process.exit(1)
    }finally{hold=null;release()}
  }finally{checking=false}
}
module.exports={state,track,gate,poll}
