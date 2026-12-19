// Recompose the film for a portrait gate. Horizontal field 56.25% of the
// original, preserving scale at the ridge and giving sky & floor more headroom.
const from=[1920,1080], to=[1080,1440]
function precompute(div){
  const [iw,ih]=from.map(k=>k/div),[w,h]=to.map(k=>k/div);
  let src=new Uint32Array(w*h),blend=new Uint8Array(w*h);
  for(let x=0;x<w;x++){
    let k=((x+.5)/w*2-1)**2
    let target=.53*h+109/div*k
    let source=.53*ih+(36.45*k+.36*k*k)/div
    for(let y=0;y<h;y++){
      let dy=y+.5-target
      let dist=dy>=0?h-target:target
      let ratio=dy>=0?(ih-source)/(h-target):source/target
      let pos=source+dy*(1-(1-ratio)*Math.abs(dy)/dist)-.5
      pos=Math.max(0,Math.min(ih-1.001,pos))
      src[y*w+x]=Math.floor(pos)*iw+(iw-w)/2+x
      blend[y*w+x]=Math.floor((pos-Math.floor(pos))*256)
    }
  }
  return function reframe(input,output,srcStart,outStart){
    for(let i=0;i<src.length;i++){
      const j=srcStart+src[i],f=blend[i]
      output[outStart+i]=(input[j]*(256-f)+input[j+iw]*f+128)>>8
    }
  }
}
const luma=precompute(1),chroma=precompute(2),fi=from[0]*from[1],fo=to[0]*to[1]
module.exports = (buffer,processed)=>{
  luma(buffer,processed,0,0)
  chroma(buffer,processed,fi,fo)
  chroma(buffer,processed,fi*1.25,fo*1.25)
}
