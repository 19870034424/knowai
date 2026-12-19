// Photometric checks on the two actual web gates. The centre follows the
// same optical projection as the film. All signal measurements use the decode.
const {spawnSync}=require('node:child_process')
const {ffmpeg,starts,fps,lengths}=require('./project.cjs')
const fail=(file,msg)=>{console.error(file,msg);process.exitCode=1}
const cam = new WebAssembly.Instance(new WebAssembly.Module(require('node:fs').readFileSync('kino.wasm'))).exports
function water(file) {
  const contact=66 // zero-based local frame at first tangency
  const phone=file.includes('mobile')
  const centre=cam.travelAt(4,(contact+.5)/fps)
  const u=phone?.5+.5625*(centre-.5):centre
  const h=(2*u-1)**2,z=96*h+3*h*h
  const x=centre*(phone?720:1600)
  const a=(2*centre-1)**2
  const sy=1080*.53+1.2*z,ty=1440*.53+109*a
  const ratio=(1080-sy)/(1440-ty)
  const b=(1-ratio)/(1440-ty)
  const y=phone?(ty+(1-Math.sqrt(1-4*b*1.2*181))/(2*b))/1.5:477+z+181
  const left=2*Math.round((x-108)/2),top=2*Math.round((y-154)/2)
  const cx=x-left,cy=y-top,w=216,n=w*236
  const r=spawnSync(ffmpeg,['-v','error','-ss',String(starts[4]),'-i',file,'-vf','crop=216:236:'+left+':'+top+',extractplanes=y','-frames:v',String(lengths[4]),'-f','rawvideo','pipe:1'],{maxBuffer:36*1024*1024,windowsHide:true})
  if(r.status!==0)throw r.error || Error(String(r.stderr))
  const d=r.stdout
  if (d.length/n!==lengths[4])throw Error('Incomplete tea take in '+file)
  const sample=(i,x,y)=>d[n*i+Math.round(cy+y-.5)*w+Math.round(cx+x-.5)]
  let rad=phone?.8:1
  let touch=-1,ring=-1,pre=0,surface=0,lower=[]
  for(let i=45;i<=80;i++){
    // Bottom of the high-contrast caustic, relative to the free surface.
    let bottom=-135
    for(let j=-135;j<=4;j++)for(let dx=-17;dx<=14;dx++){
      if(sample(i,dx,j)>=124)bottom=j
    }
    if(i<contact)lower.push(bottom)
    if(bottom>=-4 && touch===-1)touch=i
    // Measure the two flanks outside the silhouette and its mirror image.
    // An isolated glint cannot pass as a disturbance on both sides.
    let left=0,right=0
    for(let dx=19;dx<35;dx++)for(let dy=-6;dy<=6;dy++){
      const offset=Math.round(rad*dx)
      left+=Math.abs(sample(i,-offset,dy)-sample(60,-offset,dy))
      right+=Math.abs(sample(i,offset,dy)-sample(60,offset,dy))
    }
    const bilateral=Math.min(left,right)/(16*13)
    if(i<contact)pre=Math.max(pre,bilateral)
    if(bilateral>5 && ring===-1)ring=i
    surface=Math.max(surface,bilateral)
  }
  const time=frame=>frame<0?'none':(starts[4]+frame/fps).toFixed(3)+'s'
  console.log(file,'contact',time(touch),'bilateral ripple above threshold',time(ring),
    'surface change before/after',pre.toFixed(2),surface.toFixed(2))
  if(touch!==contact || ring<=touch || ring>touch+8 || pre>=3 || surface<8)fail(file,'unexpected contact sequence')
  if(lower.some((v,i)=>i && v<=lower[i-1]))fail(file,'interrupted fall')
}
process.argv.slice(2).forEach(water)
