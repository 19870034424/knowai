// Render to a separate work directory. Publication is a separate explicit step.
const {spawn}=require('node:child_process')
const {once}=require('node:events')
const {ffmpeg,starts,count,fps}=require('./project.cjs')
const mobile=process.argv[2]==='mobile'
const framing=mobile?require('./portrait.cjs'):null
const input=mobile?'negative-portrait.mp4':'negative-wide.mp4'
const output=mobile?'KnowAI-portrait.mp4':'KnowAI-master.mp4'
const grade=require('./grade.cjs')(input,1920,1080,mobile)
const src=1920*1080*1.5,dst=mobile?1080*1440*1.5:src
const dec=spawn(ffmpeg,['-loglevel','error','-threads','3','-i',input,'-an','-pix_fmt','yuv420p','-f','rawvideo','pipe:1'],
   {stdio:['ignore','pipe','inherit'],windowsHide:true})
const enc=spawn(ffmpeg,['-loglevel','error','-y','-f','rawvideo','-pix_fmt','yuv420p',
  '-s',mobile?'1080x1440':'1920x1080','-framerate',String(fps),'-i','pipe:0','-an','-colorspace','bt709',
  '-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-threads','4','-crf','11',
  '-preset','veryfast','-force_key_frames',starts.join(','),'-x264-params','scenecut=0:open-gop=0',
  '-g',String(Math.round(fps*4.5)),'-movflags','+faststart',output],
  {stdio:['pipe','ignore','inherit'],windowsHide:true})
;(async()=>{
  let n=0,pos=0,frame=Buffer.allocUnsafe(src)
  const done=Promise.all([once(dec,'close'),once(enc,'close')])
  for await(const chunk of dec.stdout){
    let off=0
    while(off<chunk.length){
      let take=Math.min(chunk.length-off,src-pos)
      chunk.copy(frame,pos,off,off+take)
      off+=take;pos+=take
      if(pos!==src)continue
      grade(frame,n++)
      const out=mobile?Buffer.allocUnsafe(dst):frame
      if(mobile)framing(frame,out)
      else frame=Buffer.allocUnsafe(src)
      pos=0
      if(!enc.stdin.write(out))await once(enc.stdin,'drain')
    }
  }
  enc.stdin.end()
  const finished=await done
  console.log(output,n,'exposures',finished)
  if(pos||n!==count||finished.some(([code])=>code!==0))process.exitCode=1
})().catch(err=>{dec.kill();enc.kill();console.error(err);process.exitCode=1})
