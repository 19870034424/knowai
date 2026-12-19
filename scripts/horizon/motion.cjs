// Verify the encoded headlamp, not just the authored spline.
const {spawnSync}=require("node:child_process")
const {ffmpeg,ffprobe,lengths,starts,fps}=require('./project.cjs')
const fs=require('node:fs')
const path=new WebAssembly.Instance(new WebAssembly.Module(fs.readFileSync('kino.wasm'))).exports
const run=(exe,params)=>{
  const result=spawnSync(exe,params,{encoding:null,windowsHide:true,maxBuffer:126*1024*1024})
  if(result.status!==0)throw Error(result.stderr||result.error)
  return result.stdout
}
const squared=v=>v*v
const arc=u=>477+squared(2*u-1)*(96+3*squared(2*u-1))
const yOf=(u,h)=>.53*960+109*2/3*squared(2*u-1)-.8*h
const fail=message=>{console.error(message);process.exitCode=1}
const fixed=x=>Number(x.toFixed(2))
function coords(data,base,width,height,px,py,k){
  let wx=0,wy=0,w=0
  for(let j=Math.round(py-6*k);j<=Math.round(py+6*k);j++){
    for(let i=Math.round(px-9*k);i<=Math.round(px+9*k);i++){
      let c=base+3*(j*width+i)
      let g=data[c+1],b=data[c+2],r=data[c]
      let m=squared(Math.max(0,g-124)/131)*squared(Math.max(0,r-166)/89)*(.52+.48*Math.min(1,b/116))
      let weight=m*Math.exp(-squared((j+.5-py)/(5.4*k))-squared((i+.5-px)/(6.8*k)))
      wx+=(i+.5)*weight;wy+=(j+.5)*weight;w+=weight
    }
  }
  if(!Number.isFinite(wx/w))throw Error('lost trajectory near '+px+','+py)
  return [wx/w,wy/w]
}
function inspect(file) {
  const stream=JSON.parse(run(ffprobe,['-v','error','-show_entries','stream=height,width','-of','json',file])).streams[0]
  let phone=stream.width<stream.height,srcW=stream.width,srcH=stream.height
  let small=phone||file.includes('mobile-')||file.includes('negative-portrait'),mid=small?900:1600
  let scale=phone?srcW/720:srcW/1600
  let activeW=phone?srcW:mid*scale
  const offset=(srcW-activeW)*.5
  const X=u=>offset+activeW*u
  const Y=(u,h=11.9)=>phone?scale*yOf(u,h):scale*(arc(X(u)/srcW)-h)
  const even=x=>2*Math.round(x/2)
  const left=even(X(.145)),top=even(Y(.44)-18)
  const width=even(X(.420)-left),height=even(Y(.16)+24-top)
  const bytes=width*height*3
  const single=file.includes('full-rail')
  const raw=run(ffmpeg,['-v','error',...(single?[]:['-ss','4.2']),'-i',file,'-frames:v',String(lengths[1]),'-vf','crop='+[width,height,left,top].join(':'),'-pix_fmt','rgb24','-f','rawvideo','pipe:1'])
  if(raw.length!==bytes*lengths[1])throw Error('wrong rail length')
  const rows=[]
  for(let i=0;i<lengths[1];i++){
    const t=(i+.5)/fps,u=path.travelAt(1,t)
    const [x,y]=coords(raw,i*bytes,width,height,X(u)-left,Y(u)-top,scale*(phone?.8:1))
    rows.push([(x+left-offset)/activeW*1600,(y+top-Y(u))/scale])
  }
  const speeds=[]
  for(let end=12;end<=rows.length;end+=12){
    const x=rows.slice(end-12,end).map(point=>point[0])
    speeds.push(x.reduce((acc,v,i)=>acc+v*(i-5.5),0)/143*fps)
  }
  const cruise=speeds.slice(2)
  const expected=1600*(path.travelAt(1,2)-path.travelAt(1,1))
  const minStep=Math.min(...rows.slice(1).map(([x],i)=>x-rows[i][0]))
  console.log(file,'1600px-equivalent px/s by 0.20s intervals',speeds.map(fixed).join(' '),'min delta',fixed(minStep),'px')
  if(minStep<=0||Math.max(...cruise.map(v=>Math.abs(v-expected)))>expected*.045)fail('headlamp drifted from cruise')
  if(!single){
    const at=starts.slice(1).map(t=>Math.round(t*fps))
    const h=even(172*scale),y=even(srcH*.493)
    const select="select='"+at.flatMap(n=>[n-1,n]).map(i=>'eq(n,'+i+')').join('+')+"'"
    const seq=run(ffmpeg,['-v','error','-i',file,'-vf',select+',crop='+[srcW,h,0,y].join(':'),'-fps_mode','vfr','-pix_fmt','rgb24','-f','rawvideo','pipe:1'])
    for(let i=0;i<6;i++){
      const pair=[0,1].map(phase=>{
        const u=path.travelAt(i+phase,phase?.5/fps:(lengths[i]-.5)/fps)
        const height=i===4?2.75:11.9 // the wet lip and the grazing glove
        const [x,cy]=coords(seq,(2*i+phase)*srcW*h*3,srcW,h,X(u),Y(u,height)-y,scale*(phone?.8:1))
        return [x,cy,X(u),Y(u,height)-y]
      })
      let [a,b]=pair,advance=b[0]-a[0],bias=Math.hypot(advance-(b[2]-a[2]),(b[1]-a[1])-(b[3]-a[3]))
      console.log('cut',at[i]/fps,'s, dx',fixed(advance),'px, registration error',fixed(bias),'px')
      if(bias>2.55*scale||advance<=-.25*scale)fail('Inspect join '+(i+1))
    }
  }
}
for(let i=0;i<6;i++){
  let t=lengths[i]/fps,h=.004,cut=path.travelAt(i,t),inside=path.travelAt(i+1,0)
  let a=(cut-path.travelAt(i,t-h))/h,b=(path.travelAt(i+1,h)-inside)/h
  if(Math.abs(inside-cut)*1600>.001||Math.abs(a-b)*1600>.15)fail('Broken position/velocity at cut '+(i+1))
}
for(let file of process.argv.slice(2))inspect(file)
