const { spawn, spawnSync } = require('node:child_process');
const fs = require("node:fs");
const {scenes,lengths,fps,ffmpeg}=require('./project.cjs')
const cmd=process.argv[2],s=process.argv[3]||"all";
if (!['still','tiles','test','full'].includes(cmd)) throw Error('Use still, tiles, test or full')
const jobs=Number(process.env.FRAME_JOBS || 4)
if (!Number.isInteger(jobs)||jobs<1||jobs>16) throw Error('FRAME_JOBS must be an integer from 1 to 16')
const run = async name=>{
  let id=scenes.indexOf(name);if(id<0)throw Error(name)
  let still=cmd==='still', test=cmd==='test',tiles=cmd==='tiles';
  let width=+(process.argv[4] || (still?1600:tiles?800:test?960:1920));
  let from=+(process.argv[5]||0),n=still?1:tiles?6:Math.min(lengths[id]-from,+(process.argv[6]||1000))
  // Pixel storage is statically sized for at most 1920 x 1080. Do not let
  // a malformed preview command overwrite the full take used in the edit.
  if (!Number.isInteger(width)||width<32||width>1920||width%(still||tiles?16:32))throw Error('Invalid 16:9 frame size')
  if (!Number.isInteger(from)||from<0||!Number.isInteger(n)||n<1||from+n>lengths[id])throw Error('Shot range is invalid')
  if (cmd==='full' && (width!==1920||from||n!==lengths[id]))throw Error('Use test for partial takes')
  let step=tiles?Math.floor((lengths[id]-from-1)/(n-1)):1;
  let path=still?'check-'+name+'-'+from+'.png':tiles?'tiles-'+name+'.jpg':(test?'test-':'full-')+name+'.mp4'
  let out=still?['-frames:v','1','-update','1']:tiles?['-vf','tile=2x3','-q:v','2','-frames:v','1','-update','1']:['-vf','scale=out_color_matrix=bt709:flags=lanczos,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-threads','4','-preset','veryfast','-crf',test?'14':'11','-movflags','faststart']
  if (process.env.MOBILE==='1') path='mobile-'+path;
  let start=Date.now()
  const opt={windowsHide:true,stdio:['ignore','pipe','inherit']}
  const p=spawn(process.execPath,[require.resolve('./bake.cjs'),name,String(width),String(from),String(n),String(step)],opt)
  const f=spawn(ffmpeg,['-hide_banner','-loglevel','error','-y','-f','rawvideo','-vcodec','rawvideo','-pix_fmt','rgb24','-s',width+'x'+(width*9/16),'-framerate',fps,'-i','pipe:0','-an',...out,path],{windowsHide:true,stdio:['pipe','ignore','inherit']})
  let failure
  f.stdin.on('error',e=>{failure=e; p.kill()})
  p.stdout.pipe(f.stdin)
  let rc=await Promise.all([p,f].map(child=>new Promise((res,rej)=>{child.on('error',rej);child.on('close',res)})))
  if(failure||rc.some(code=>code!==0))throw (failure||Error(rc.join('/')))
  console.log(path,n+' frames, '+Math.round(fs.statSync(path).size/1024)+' KiB in '+((Date.now()-start)/1000).toFixed(1)+'s')
}
;(async()=>{for(const name of (s==='all'?scenes:s.split(',')))await run(name)})()
