const fs=require('node:fs')
const {spawnSync}=require('node:child_process')
const {ffmpeg,starts,fps,scenes:ids}=require('./project.cjs')
const path=new WebAssembly.Instance(new WebAssembly.Module(fs.readFileSync('kino.wasm'))).exports
const states=starts.slice(1).map((_,i)=>path.travelAt(i+1,0))
const cuts=starts.slice(1).map(t=>Math.round(t*fps))
let film=process.argv[2]||'horizon.mp4'
function ff(args,buf) {
 let r=spawnSync(ffmpeg,['-loglevel','error','-y',...args],{input:buf,maxBuffer:192*1024*1024,windowsHide:true})
 if(r.status!==0)throw Error(r.stderr.toString().slice(-210));return r.stdout
}
let phone=film.includes('mobile')
let w=phone?720:1600,h=phone?960:w*9/16
let select="select='"+cuts.flatMap(n=>[n-1,n]).map(n=>'eq(n,'+n+')').join('+')+"'"
let data=ff(['-i',film,'-vf',select,'-fps_mode','vfr','-pix_fmt','rgb24','-f','rawvideo','pipe:1'])
let crops=[],fw=phone?168:Math.round(w*.148/2)*2,fh=Math.round(fw*.52/2)*2
const bell=t=>Math.exp(-t*t)
for(let i=0;i<12;i++){
 let k=i>>1,u=states[k],x=w*u
 let uv=(u-.5)*2,s=uv**2
 let reach=k===4?2.75:11.9
 let y=h*(.53+(phone?109/1440*s:(96*s+3*s*s)/900)-(phone?reach*1.2/1440:reach/900))
 let left=Math.round(x-fw/2),top=Math.round(y-fh/2),weight=0,mx=0,my=0
 let base=i*w*h*3
 for(let j=top;j<top+fh;j++){
    let start=base+(j*w+left)*3
    crops.push(data.subarray(start,start+fw*3))
 }
 let ratio=phone?720/900:w/1600
 for(let j=Math.floor(y-7*ratio);j<=y+7*ratio;j++)for(let z=Math.floor(x-8*ratio);z<=x+8*ratio;z++){
    let at=base+(j*w+z)*3
    let [r,g,b]=data.subarray(at,at+3)
    let p=(Math.max(0,r-181)/74)**2*(Math.max(0,g-55)/200)**2*bell((j-y)/(ratio*6))*bell((z-x)/(ratio*7))
    weight+=p;mx+=(z+.5)*p;my+=(j+.5)*p
 }
 const err=Math.hypot(mx/weight-x,my/weight-y)
 const coords=(u*100).toFixed(1)+'%, '+(mx/weight).toFixed(1)+','+(my/weight).toFixed(1)
 console.log(i%2?'IN':'OUT',ids[k+i%2],coords,'offset',err.toFixed(2),'DX/DY',(mx/weight-x).toFixed(2),(my/weight-y).toFixed(2))
 if(err>3.5||!Number.isFinite(err))process.exitCode=1
}
ff(['-s',fw+'x'+fh,'-pixel_format','rgb24','-f','rawvideo','-i','pipe:0','-vf','scale=336:-2:flags=lanczos,tile=2x6:padding=4:color=0x222222','-q:v','2','-frames:v','1','-update','1','match-'+(phone?'mobile':'wide')+'.jpg'],Buffer.concat(crops))
