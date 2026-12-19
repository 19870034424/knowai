// Assemble the takes, derive the first-frame covers and encode local web renditions.
const fs=require('node:fs')
const {spawnSync}=require('node:child_process')
const {ffmpeg,starts,fps,scenes,count}=require('./project.cjs')
const [what,format,quality]=process.argv.slice(2)
if(!['wide','mobile'].includes(format))throw Error('Choose wide or mobile')
const mobile=format==='mobile'
const ff=(...args)=>{
  let r=spawnSync(ffmpeg,['-hide_banner','-loglevel','error','-y',...args],{stdio:'inherit',windowsHide:true})
  if(r.status!==0)throw Error(r.error||String(r.status))
}
const base='horizon'+(mobile?'-mobile':'')
const input=mobile?'KnowAI-portrait.mp4':'KnowAI-master.mp4'
const size=mobile?'720:960':'1600:900'
const vf='scale='+size+':flags=lanczos,setsar=1'
const flags=['-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-pix_fmt','yuv420p']
const keys=['-force_key_frames',starts.join(','),'-g',String(Math.round(4.5*fps))]
switch(what){
  case 'master':{
    const file=(mobile?'portrait':'wide')+'-reel.txt'
    const list=scenes.map(n=>"file '"+(mobile?'mobile-':'')+"full-"+n+".mp4'").join('\n')+'\n'
    fs.writeFileSync(file,list)
    ff('-f','concat','-safe','0','-i',file,'-an','-c:v','copy','-movflags','+faststart',mobile?'negative-portrait.mp4':'negative-wide.mp4')
    break
  }
  case 'cover':
    ff('-i',input,'-frames:v','1','-vf',vf,'-c:v','libwebp','-quality','84',base+'-cover.webp')
    break
  case 'mp4':
  case 'webm': {
    const path=(process.env.OUTPUT||base)+'.'+what
    // Protect the independently compressed first and last exposures against
    // a shimmer in the dark dunes. No extra keyframe or duplicate time stamp.
    const boundary=':zones=0,3,q=15/'+(count-7)+','+(count-1)+',q=15'
    const codec=what==='mp4'?
      ['-c:v','libx264','-preset','slow','-threads','6','-crf',quality||'21',
        '-maxrate',mobile?'2090k':'4120k','-bufsize',mobile?'2680k':'6280k',
        '-x264-params','scenecut=0:open-gop=0:aq-mode=3:aq-strength=0.92'+boundary,'-profile:v','high','-movflags','+faststart']:
      ['-c:v','libvpx-vp9','-threads','6','-tile-columns',mobile?'1':'2','-row-mt','1','-speed','3',
        '-crf',quality||'31','-b:v','0','-aq-mode','0','-auto-alt-ref','1',
        '-lag-in-frames','18','-deadline','good','-cluster_time_limit','1200']
    const start=Date.now()
    ff('-i',input,'-map_metadata','-1','-an','-vf',vf,...flags,...keys,...codec,path)
    console.log(path,size,Math.round(fs.statSync(path).size/1024)+' KiB',Math.round((Date.now()-start)/1000)+'s')
    break
  }
  default:throw Error('Expected master, cover, mp4 or webm')
}
