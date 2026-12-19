// Shot matching in 709 Y'CbCr. Condition a *colour field* for each cut,
// never dissolve two moving subjects, pin a frame, or blend the two takes.
// Sky and earth are filtered separately in horizon-relative coordinates.
const {spawnSync}=require('node:child_process')
const {ffmpeg,starts,fps}=require('./project.cjs')
const fs=require('node:fs')
const camera = new WebAssembly.Instance(new WebAssembly.Module(fs.readFileSync('kino.wasm'))).exports
const cuts=starts.slice(1).map(t=>Math.round(t*fps))
const widths=[.36,.236,.246,.385,.429,.36]
const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x))
const ramp=x=>{x=clamp(x,0,1);return x*x*(3-2*x)}
const hill=x=>{const r=((x-.5)*2)**2;return .53+r*(96+3*r)/900}
const samples="select='"+cuts.flatMap(n=>[n-1,n]).map(n=>'eq(n,'+n+')').join('+')+"'"
function decode(file,w,h,pix){
  const r=spawnSync(ffmpeg,['-v','error','-threads','3','-i',file,'-vf',samples+',scale='+w+':'+h+':flags=area','-fps_mode','vfr','-pix_fmt',pix,'-f','rawvideo','pipe:1'],{encoding:null,windowsHide:true,maxBuffer:48*1024*1024})
  if(r.status!==0)throw Error(r.stderr||r.error)
  return r.stdout
}
// Build a sparse map of the ambient exposure on the two banks of the cut.
const W=192,H=108,nx=32,ny=80
function makeMap(data,id,cx){
  let samples=new Float32Array(nx*ny*4)
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    let u=(x+.5)/W,d=((y+.5)/H-hill(u))*900
    // Omit silhouettes, the rim, pin lights, and other tiny highlights.
    let index=(2*id*3*H+y)*W+x
    if(Math.abs(d)<7|| (d>-82&&d<16&&Math.abs(u-cx)<.055))continue
    if(Math.max(data[index],data[index+3*W*H])>214)continue
    const b=clamp(Math.floor(d/14)+ny/2,0,ny-1)
    const j=(b*nx+Math.floor(u*nx))*4
    for(let c=0;c<3;c++){
      const q=index+c*W*H
      samples[j+c]+=data[q+3*W*H]-data[q]
    }
    samples[j+3]++
  }
  const grid=new Float32Array(nx*ny*3)
  for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){
    const addr=(y*nx+x)*3
    let total=0
    for(let dy=-5;dy<=5;dy++)for(let dx=-6;dx<=6;dx++){
      if(x+dx<0||x+dx>=nx||y+dy<0||y+dy>=ny)continue
      if((y<ny/2)!=(y+dy<ny/2))continue
      let w=Math.exp(-.5*((dx/2.35)**2+(dy/1.64)**2))
      const ptr=((y+dy)*nx+x+dx)*4
      for(let c=0;c<3;c++)grid[addr+c]+=samples[ptr+c]*w
      total+=samples[ptr+3]*w
    }
    for(let c=0;c<3;c++)grid[addr+c]/=Math.max(.01,total)
  }
  return grid
}
function expandMap(g,w,h,id,cx){
  const field=new Int16Array(w*h*1.5)
  // Low frequency exposure travels over each transition. Regional density is
  // deliberately strongest in open sky, weakest over the moving light itself.
  for(let j=0;j<h;j++){
    const v=(j+.5)/h
    for(let i=0;i<w;i++){
      const u=(i+.5)/w
      const d=(v-hill(u))*900
      const gx=clamp(nx*u-.5,0,nx-1.00001),gy=clamp(ny/2+d/14-.5,0,ny-1.00001)
      const x=Math.floor(gx),y=Math.floor(gy),fx=gx-x,fy=gy-y
      const at=3*(y*nx+x)
      const subject=ramp(((u-cx)/.048)**2+((d+13)/44)**2)
      const upper=ramp((12-d)/56)
      const crest=1-ramp(Math.abs(d)/116)
      const amount=(.54+.39*upper+.054*crest)*(.08+.92*subject)
      const lum=[1,.70,.71,.96,.97,.92][id]
      for(let c=0;c<=((i&1)||(j&1)?0:2);c++){
        let k=at+c
        const a=g[k]+(g[k+3]-g[k])*fx
        const b=g[k+nx*3]+(g[k+nx*3+3]-g[k+nx*3])*fx
        let val=(a+(b-a)*fy)*amount*(c?.88:lum)
        let cap=c?41:76
        const p=c?w*h+(c-1)*(w*h/4)+(j>>1)*(w>>1)+(i>>1):j*w+i
        field[p]=Math.round(clamp(val,-cap,cap)*64)
      }
    }
  }
  return field
}
function grader(file,w,h,mobile){
  const diffusion=decode(file,W,H,'yuv444p'),size=w*h
  const tide=new Float32Array(256)
  for(let i=0;i<256;i++)tide[i]=(.18+.82*ramp((i-15)/28))*ramp((235-i)/58)
  let previous=-1,field
  return function print(buf,index){
    const id=cuts.findIndex((c,i)=>Math.abs(c-index-.5)<widths[i]*fps)
    if(id===-1)return
    const dt=cuts[id]-(index+.5)
    if(id!==previous){
      const pos=camera.travelAt(id+1,0)
      const cx=mobile?.5+(pos-.5)*.5625:pos
      field=expandMap(makeMap(diffusion,id,cx),w,h,id,cx)
      previous=id
    }
    const gain=Math.sign(dt)*.5*ramp(1-Math.abs(dt)/(widths[id]*fps))/64
    for(let p=0;p<size;p++){
      const a=buf[p]
      buf[p]=clamp(a+Math.round(field[p]*gain*tide[a]),16,235)
    }
    for(let p=0,j=0;j<h;j+=2)for(let i=0;i<w;i+=2,p++){
      let u=size+p,v=u+size/4
      // Protect white rims and saturated glints from complementary casts.
      let luminance=buf[j*w+i]
      let strength=(1-.86*ramp((luminance-127)/73))*(1-.68*ramp((Math.abs(buf[v]-128)-42)/49))
      buf[u]=clamp(buf[u]+Math.round(field[u]*gain*strength),16,240)
      buf[v]=clamp(buf[v]+Math.round(field[v]*gain*strength),16,240)
    }
  }
}
if(require.main===module){
  const neg='negative-wide.mp4',w=640,h=360,n=w*h*1.5
  const apply=grader(neg,w,h,false),seq=decode(neg,w,h,'yuv420p')
  for(let i=0;i<2*cuts.length;i++)apply(seq.subarray(n*i,n*(i+1)),cuts[i>>1]-1+(i&1))
  const preview=spawnSync(ffmpeg,['-v','error','-y','-s',w+'x'+h,'-pix_fmt','yuv420p','-f','rawvideo','-i','pipe:0','-vf','scale=480:270:flags=lanczos,tile=2x6:padding=2','-frames:v','1','-q:v','1','-update','1','matched.jpg'],{input:seq,windowsHide:true})
  if(preview.status!==0)throw Error(preview.stderr||preview.error)
}
module.exports=grader
