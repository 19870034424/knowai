const fs=require('node:fs')
const {scenes,lengths,root,fps}=require('./project.cjs')
const inst=new WebAssembly.Instance(new WebAssembly.Module(fs.readFileSync("kino.wasm"))).exports
const p=inst.input(),w=1920,n=w*1080
// A resize can freeze a frame from either gate. Check that the crop anchor
// on the page has the same entry and exit points as the animated subject.
const app=fs.readFileSync(require('node:path').join(root,'src/components/landing/HorizonHero.tsx'),'utf8')
const stations=JSON.parse(app.match(/const stations\s*=\s*(\[[^\]]+\])/)[1])
for(let i=0;i<lengths.length;i++){
  if(Math.abs(inst.travelAt(i,0)-stations[i])>1e-5 ||
    Math.abs(inst.travelAt(i,lengths[i]/fps)-stations[i+1])>1e-5 ||
    stations.length!==lengths.length+1)throw Error('Update the orientation anchor in shot '+scenes[i])
}
function stage(k,i,phone){new Uint8Array(inst.memory.buffer,p,1672*941*3).set(fs.readFileSync(k+".rgb"));inst.prepare(i,w,phone)}
function capture(t){inst.draw(t);return new Uint8Array(inst.memory.buffer,p,n*3).slice()}
function delta(a,b){
  let abs=0,peak=0
  for(let i=0;i<a.length;i+=3){
    const v=.2126*(a[i]-b[i])+.7152*(a[i+1]-b[i+1])+.0722*(a[i+2]-b[i+2])
    abs+=Math.abs(v)
    peak=Math.max(peak,Math.abs(v))
  }
  return {mean:abs/n,peak}
}

for(let phone=0;phone<2;phone++){
  stage(scenes[0],0,phone)
  inst.keepDune()
  const before=capture(-1),first=capture(0),second=capture(1)
  const last=lengths.length-1,tail=lengths[last]-1
  stage(scenes[last],last,phone)
  const end=capture(tail),previous=capture(tail-1)
  const seam=delta(first,end).mean,pre=delta(end,previous).mean,post=delta(second,first).mean
  const comparison=delta(end,before)
  console.log(phone?'portrait':'wide','uncompressed Y changes at loop',pre.toFixed(5),seam.toFixed(5),post.toFixed(5))
  // The end of the orbital sunrise has to be the actual previous exposure
  // of the walk. Permit at most one 8-bit rounding level in the sky.
  if(comparison.peak>1 || seam<.01 || Math.abs(2*seam/(pre+post)-1)>.08){
    throw Error('Discontinuity between end and negative-time walk')
  }
}
