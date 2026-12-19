const { Worker, isMainThread, parentPort, workerData }=require('node:worker_threads');
const fs=require('node:fs')
const scenes = isMainThread ? require('./project.cjs').scenes : workerData.scenes
const [name,width,start,count,step]=process.argv.slice(2).map((v,i)=>i?Number(v):v);
if (isMainThread) {
  const opts={scenes,name,width,start,step,module:new WebAssembly.Module(fs.readFileSync('kino.wasm'))}
  const pool=[]
  let expected=0,next=0,reading=false
  const backlog=new Map()
  function issue(w) {
    if(next<count) w.postMessage(next++)
    else w.terminate()
  }
  function read(){
    reading=false
    while(backlog.has(expected)){
      const {w,data}=backlog.get(expected)
      backlog.delete(expected++)
      issue(w)
      let ok=process.stdout.write(data)
      if (!ok){reading=true;process.stdout.once('drain',read);break}
    }
  }
  let threads=Math.min(count,Number(process.env.FRAME_JOBS||4))
  for(let j=0;j<threads;j++) {
    let w=new Worker(__filename,{workerData:opts})
    pool.push(w)
    w.on('message',({i,data})=>{backlog.set(i,{w,data});if(!reading)read()})
    w.on('error',e=>{console.error(e);process.exit(1)})
    issue(w)
  }
} else {
  const {width:w,name:n,module}=workerData
  const env={};
  for(let {name} of WebAssembly.Module.imports(module))env[name]=Math[name.replace(/f$/,'')];
  const instance=new WebAssembly.Instance(module,{env}).exports
  const addr=instance.input()
  function prepare(k){
    const source=fs.readFileSync(k+'.rgb')
    if(source.length!==1672*941*3)throw Error('Incorrect raw plate length for '+k)
    new Uint8Array(instance.memory.buffer,addr,source.length).set(source)
    instance.prepare(scenes.indexOf(k),w,process.env.MOBILE==='1'?1:0)
  }
  if(n==='orbit'){
    prepare('sand')
    instance.keepDune()
  }
  prepare(n)
  const image = new Uint8Array(instance.memory.buffer,addr,w*(w*9/16)*3)
  parentPort.on('message',i=>{
    instance.draw(workerData.start+i*workerData.step);
    const data=image.slice();
    parentPort.postMessage({i,data},[data.buffer])
  })
}
