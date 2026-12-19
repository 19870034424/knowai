// Decode every frame. Check time stamps as well as packet counts so that
// replacing a missing frame with a doubled one cannot pass the cadence test.
const fs = require('node:fs')
const {spawnSync} = require('node:child_process')
const {createHash} = require('node:crypto')
const {ffmpeg,ffprobe,scenes,starts,fps,lengths,count} = require('./project.cjs')
const cuts = [...starts.map(t=>Math.round(t*fps)),count]
const times = [36,366,522,656,805,974,1132]
function run(exe, args) {
  const r = spawnSync(exe,args,{encoding:null,maxBuffer:100*1024*1024,windowsHide:true})
  if (r.status!==0) throw r.error || Error(r.stderr)
  return r.stdout
}
function expect(ok, message) {
  if (!ok) { console.error(message); process.exitCode=1 }
}
for (const file of process.argv.slice(2)) {
  const stat = JSON.parse(run(ffprobe,['-v','error','-show_packets','-show_entries',
    'packet=pts_time,size,flags:stream=codec_name,codec_type,width,height,avg_frame_rate:format=duration','-of','json',file]))
  const sizes=scenes.map(()=>0), frames=scenes.map(()=>0), keys=[]
  const pts=stat.packets.sort((a,b)=>+a.pts_time - +b.pts_time)
  let maxSkew=0
  pts.forEach((p,n)=>{
    const frame=Math.round(p.pts_time*fps)
    const index=cuts.findLastIndex(t=>t<=frame)
    sizes[index]+=Number(p.size); frames[index]++
    if(p.flags.startsWith('K')) keys.push(frame)
    maxSkew=Math.max(maxSkew,Math.abs(+p.pts_time-n/fps))
  })
  const v=stat.streams[0], vertical=v.width<v.height
  const [num,den]=v.avg_frame_rate.split('/').map(Number)
  console.log(file,v.width,v.height,stat.format.duration+'s',v.codec_name,v.avg_frame_rate,Math.round(fs.statSync(file).size/1024)+' KiB')
  console.log('keyframes',keys.join(','),'lengths',frames.join(','),'KiB by shot',sizes.map(n=>Math.round(n/1024)).join(','))
  expect(stat.streams.length===1 && v.codec_type==='video',file+' unexpected streams')
  expect(num/den===fps && Math.abs(stat.format.duration-count/fps)<.001 && maxSkew<.00051,file+' irregular timing')
  expect(frames.join()===lengths.join() && cuts.slice(0,-1).every(n=>keys.includes(n)),file+' incorrect chapter boundaries')
  if (!process.env.CHECKMOTION) continue
  const data=run(ffmpeg,['-loglevel','error','-i',file,'-vf','scale=240:136,format=gray','-fps_mode','passthrough','-f','rawvideo','pipe:1'])
  const size=240*136
  expect(data.length===count*size,file+' incorrect decoded length')
  function difference(a,b) {
    let sum=0
    for(let i=0;i<size;i++) sum+=Math.abs(data[a*size+i]-data[b*size+i])
    return sum/size
  }
  const step=Math.round(fps/10)
  for (const [i,name] of scenes.entries()) {
    const start=cuts[i], end=cuts[i+1], distinct=new Set()
    let darkest=255, motion=0
    for(let n=start;n<end;n++){
      const frame=data.subarray(n*size,(n+1)*size)
      distinct.add(createHash('sha256').update(frame).digest('hex'))
      let sum=0
      for(let p=0;p<frame.length;p++)sum+=frame[p]
      darkest=Math.min(darkest,sum/size)
      if(n>=start+step)motion+=difference(n,n-step)
    }
    console.log(name,distinct.size+'/'+(end-start),'min luma',darkest.toFixed(1),'0.1s change',(motion/(end-start-step)).toFixed(2))
    expect(distinct.size===end-start && darkest>6,file+' repeated or dark frames in '+name)
  }
  const seam=difference(count-1,0)
  let local=0
  for(let i=1;i<=step;i++)local+=difference(i-1,i)+difference(count-i-1,count-i)
  local/=2*step
  // An IDR and a predictive frame have independent quantization. Check
  // absolute error, coherent exposure change and visible outliers separately.
  // loop.cjs also checks true motion continuity before either encoding pass.
  let bias=0,changed=0
  for(let p=0;p<size;p++){
    const diff=data[p]-data[(count-1)*size+p]
    bias+=diff
    if(Math.abs(diff)>5)changed++
  }
  console.log('loop change',seam.toFixed(3),'/255, adjacent mean',local.toFixed(3),
    'signed change',(bias/size).toFixed(3),'pixels over 5 levels',changed+'/'+size)
  expect(seam<1 && Math.abs(bias/size)<.32 && changed/size<.01,file+' suspicious loop boundary')
  const output='proof-'+(vertical?'tall':'wide')+'-'+file.split('.').pop()+'.jpg'
  const filter="select='"+times.map(t=>"eq(n,"+t+")").join('+')+"',scale="+(vertical?'270:360':'464:261')+":flags=lanczos,tile="+(vertical?"4x2":"2x4")
  run(ffmpeg,['-hide_banner','-loglevel','error','-y','-i',file,'-vf',filter,'-frames:v','1','-update','1','-q:v','1',output])
}
