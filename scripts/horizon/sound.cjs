// Standalone stereo review cut only. Never loaded by the homepage.
// Synthesis runs offline at 48 kHz. The soundstage follows the same camera.
const {spawnSync}=require('node:child_process')
const fs=require('node:fs')
const {ffmpeg,starts,count,fps}=require('./project.cjs')
const rate=48000, length=count/fps, N=length*rate, tau=Math.PI*2
const channels=()=>[new Float32Array(N),new Float32Array(N)]
const direct=channels(), room=channels()
const {sin,cos,exp,sqrt}=Math
const gauss=z=>exp(-z*z)
let seed=993471
function dice(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const noise=()=>3.4641*(dice()-.5)
const step=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
const env=(t,len,rise,tail)=>step(0,rise,t)*step(len,len-tail,t)
const note=k=>440*Math.pow(2,(k-69)/12)
function layer(at,len,pan,end,render,send=.18){
  const a=Math.round(at*rate),b=Math.min(N,a+Math.round(len*rate))
  for(let i=Math.max(0,a);i<b;i++){
    const t=(i-a)/rate, u=t/len
    const x=render(t,u)*env(t,len,.0006,.006)
    const p=.5+.5*(pan+u*(end-pan))
    const l=sqrt(1-p)*x,r=sqrt(p)*x
    direct[0][i]+=l; direct[1][i]+=r
    room[0][i]+=l*send; room[1][i]+=r*send
  }
}
// Resonant filter with a normalized noise floor.
function band(f,q){
  const phi=tau*f/rate, a=sin(phi)/(2*q)
  const k=sqrt(a/(1+a)), b=2*cos(phi)/(1+a),c=(a-1)/(1+a)
  let x1=0,x2=0,y1=0,y2=0
  return ()=>{const x=noise(),y=k*(x-x2)+b*y1+c*y2;x2=x1;x1=x;y2=y1;y1=y;return y}
}
function air(at,len,f,q,level,p0,p1,shape,send=.14){
  const filter=band(f,q)
  layer(at,len,p0,p1,(t,u)=>filter()*level*shape(t,u),send)
}
function pulse(at,len,f,amp,attack,decay,p0,p1,send=.23,drift=0){
  layer(at,len,p0,p1,t=>{
    const cycle=f*t+drift*(1-exp(-t*21))/21
    return amp*sin(tau*cycle)*step(0,attack,t)*exp(-t/decay)
  },send)
}
// A sparse, struck felt motif. The upper partials die away before the bass.
function felt(at,key,amp,pan){
  const f=note(key), whole=f<180?5.3:3.8
  const amps=[.91,.56,.274,.195,.095,.057,.031,.012,.008]
  for(let unison=0;unison<2;unison++){
    const f0=f*(1+(unison?1:-1)*.00189)
    for(let h=1;h<=amps.length;h++){
      const freq=f0*h*sqrt(1+h*h*.000115)
      const decay=whole/(2.79+h*.93)
      pulse(at+.0007*h,Math.min(whole,decay*6),freq,amp*amps[h-1]*(unison?.44:.56),.009,
        decay,pan+.035*unison,pan+(unison?.12:-.12),.69,h*.61)
    }
  }
  air(at,.127,680,1.3,amp*.121,pan,pan,t=>step(0,.0027,t)*exp(-t/.014),.24)
  air(at,.3,f*2.75,5.5,amp*.043,pan,pan,t=>step(0,.003,t)*exp(-t/.041),.32)
  air(at,.28,245,.84,amp*.075,pan,pan,t=>step(0,.0059,t)*exp(-t/.026),.36)
  pulse(at+.002,.7,f*1.002,amp*.085,.0017,.129,pan,pan,.7,6.72)
}
// Bowed harmonics. Slow detuning avoids perfectly phase-locked chords.
function bloom(at,len,key,amp,rise,release,width=.44){
  const f0=note(key)
  for(let v=-1;v<=1;v++){
    let p=dice()*tau,sw=dice()*tau,breathe=0
    const f=f0*(1+v*.00295), grain=band(2.5,.56)
    layer(at,len,v*width,v*width,(t,u)=>{
      breathe=.992*breathe+.008*grain()
      p+=tau*f/rate*(1+.0014*sin(t*27+sw)+.00082*breathe+.00085*sin(t*4.43+v))
      const bow=sin(p)+.231*sin(2*p+1.14)+.139*sin(3*p+.655)+.05*sin(4*p)+.052*sin(5*p+2.13)
      return amp*.575*bow*env(t,len,rise,release)*(.92+.08*sin(sw+2.03*t)+.043*breathe)
    },.5)
  }
}
// Four mutually coupled, damped delay lines with a short stereo pre-delay.
function ambience(){
  const lines=[1927,2381,3067,3823].map(n=>new Float32Array(n))
  const lp=new Float64Array(4), taps=new Float64Array(4)
  for(let i=0;i<N;i++){
    const a=room[0][i],b=room[1][i]
    let sum=0
    for(let k=0;k<4;k++){
      const l=lines[k],x=l[i%l.length]
      lp[k]+=.41*(x-lp[k]);taps[k]=lp[k]
      sum+=lp[k]
    }
    for(let k=0;k<4;k++){
      const l=lines[k]
      l[i%l.length]=(k%2?b:a)*(k<2?1:-1)+(.5*sum-taps[k])*.762
    }
    direct[0][i]+=.206*(taps[0]-taps[3]+.39*taps[1])
    direct[1][i]+=.206*(taps[1]-taps[2]-.39*taps[0])
  }
}
const [,rail,sea,sky,cup,ice,dawn]=starts
const contact=cup+66/fps

// Seven connected perspectives. The lead sound is allowed to cross a cut.
// 1. Dune wind, soft sand settling, a small rattle of lamp fittings.
for(const side of [-.87,.84]){
  const sweep=t=>env(t,5.18,.32,1.47)*(.65+.28*sin(1.61*t+side)+.19*cos(3.46*t))
  air(0,5.18,173,.92,.021,side,side,sweep)
  air(0,5.18,865,1.31,.0053,side,side,sweep)
  air(0,5.18,4850,1.02,.0015,side,side,sweep)
}
const stride=37.4/(1600*.085/4.2)
for(let n=1;n<=7;n++){
  const t=n*stride*.5, p=-.66+.031*n, a=(n%2?.84:.65)*(n>6?.57:1)*(.85+.27*dice())
  const press=t=>step(0,.014,t)*exp(-t/.048)
  const scale=.76+.45*dice()
  const slide=t=>gauss((t-.05)/(.024*scale))+.44*gauss((t-.105*scale)/.047)
  for(let j=0;j<28;j++){
    const start=dice()**2*.149,frequency=780+4000*dice(),gain=.018*a*dice()
    air(t+start,.041,frequency,1.7,gain,p,p+.04,t=>step(0,.0008,t)*exp(-t/.005),.13)
  }
  air(t,.34,147,.84,.054*a,p,p+.03,press)
  air(t,.37,525,.75,.012*a,p,p+.056,slide)
  air(t,.33,3840,1,.0059*a,p,p+.056,slide)
  pulse(t,.34,72,.061*a,.009,.044,p,p,.23,63)
  if(n===1||n===4||n===6){
    pulse(t+.14,.25,1683,.0064*a,.002,.038,p,p,.24)
    pulse(t+.15,.37,2448,.0041*a,.003,.072,p,p,.24)
  }
}
// 2. The low rail rumble leads the headlamp. Pairs of axles keep a fixed rate.
const run=t=>env(t,4.42,.9,1.35)*(.7+.3*gauss((t-2.82)/.91))
air(rail-.75,4.42,75,1.19,.041,-.69,-.14,run,.36)
air(rail-.75,4.42,319,1.88,.017,-.69,-.14,run)
air(rail-.75,4.42,1414,1.14,.0068,-.7,.11,run)
for(const [freq,amp] of [[91,.081],[182.8,.041],[367.1,.015],[739,.0091]]){
  layer(rail-.75,4.42,-.62,-.04,t=>amp*run(t)*sin(tau*freq*t+.42*sin(6*t)+.1*sin(15*t)),.46)
}
for(let i=0;i<8;i++)for(const offset of [0,.097]){
  const x=i/8,at=rail+.08+i*.369+offset,p=-.57+.49*x
  const a=(offset?.67:1)*(.48+.52*sin(x*Math.PI))
  air(at,.24,212,2.04,.075*a,p,p+.03,t=>step(0,.0039,t)*exp(-t/.041),.45)
  air(at,.19,2093,1.72,.021*a,p,p+.03,t=>step(0,.0015,t)*exp(-t/.021),.29)
  pulse(at,.32,124,.087*a,.004,.048,p,p+.05,.52,35)
  pulse(at+.016,.18,610,.029*a,.001,.027,p,p,.49,5)
  pulse(at+.018,.25,874,.016*a,.0014,.031,p,p,.56,3)
  pulse(at+.004,.14,2187,.008*a,.0011,.015,p,p,.38,4)
}
// 3. Wind in the sail, displaced water and two loose sheets snapping.
for(let i=0;i<3;i++){
  const a=sea-.53+i*1.16
  const wave=t=>.96*env(t,1.89,.56,1.15)*(.85+.16*sin(6*t)+.06*sin(29*t))
  air(a,1.89,115,.77,.038,-.61,.36,wave)
  air(a+.055,1.89,645,.78,.016,.34,-.53,wave)
  air(a+.116,1.89,4043,1.02,.0069,-.65,.58,wave)
  for(let j=0;j<51;j++){
    const f=630+dice()**2*3500,k=.0046*dice(),len=.011+dice()*.035,p=dice()*1.4-.7
    pulse(a+.35+dice()*.95,len*4,f,k,.001,len,p,p,.11,-.22*f)
  }
}
for(const a of [7.58,9.28]){
  air(a,.32,640,1.48,.024,-.13,.1,t=>step(0,.003,t)*exp(-15*t)*(.65+.4*cos(67*t)))
  pulse(a,.41,199,.045,.015,.054,-.2,.06,.3,68)
}
// 4. The main bird coasts across the gap between the second and third strokes.
for(const [t,a] of [[.344,.84],[.877,1],[1.885,.97],[2.368,.57]]){
  const p=.03+.09*t, f=sky+t-.144
  air(f,.32,224,1.35,.032*a,p-.23,p+.23,t=>gauss((t-.164)/.078))
  air(f,.35,2300,1.44,.008*a,p-.22,p+.34,t=>gauss((t-.147)/.071)*(.81+.21*sin(97*t)))
  air(f+.143,.31,807,1.87,.0078*a,p+.12,p-.06,t=>gauss((t-.114)/.054))
}
air(sky-.52,3.44,326,.86,.019,-.61,.82,t=>env(t,3.44,.49,.74))
air(sky-.29,3.06,1812,.73,.0071,.81,-.36,t=>env(t,3.06,1.33,1.39))
// 5. Quiet, then the first liquid sound at the tangent frame. The air bubble
// contracts, raising its resonant frequency. The jet lands a second time.
function drop(at,strength,pitch){
  const p=.36
  air(at,.145,1115,1.6,.021*strength,p,p,t=>step(0,.0036,t)*exp(-t/.014),.28)
  air(at,.25,402,.72,.038*strength,p,p,t=>step(0,.004,t)*exp(-t/.031),.24)
  air(at+.017,.21,2895,1.23,.011*strength,p,p,t=>step(0,.005,t)*exp(-t/.034),.28)
  air(at+.027,.29,1614,1.7,.012*strength,p,p,t=>step(0,.021,t)*exp(-t/.066),.34)
  for(let j=0;j<44;j++){
    const t=.009+dice()**1.37*.183, f=1180+dice()*3830, onset=dice()*.004
    const power=.021*strength*(.4+.6*dice())*exp(-t*15)
    pulse(at+t,.062,f,power,.0005+onset,.0019+dice()*.004,p,p+.024,.39,-f*.052)
  }
  pulse(at,.27,179,.076*strength,.0032,.03,p,p,.29,89)
  for(const [delay,f,scale,rise,d] of [[.012,633,.96,.318,.029],[.033,1305,.34,.37,.017],[.055,1792,.18,.385,.012],[.074,1543,.095,.419,.014]]){
    const k=.017
    layer(at+delay,.24,p,p+.01,t=>{
      const phase=tau*(f*pitch)*((1+rise)*t+rise*k*(exp(-t/k)-1))
      return strength*.159*scale*sin(phase)*step(0,.004,t)*exp(-t/d)
    },.47)
  }
  for(const [freq,a,decay] of [[882,.008,.193],[1643,.003,.127],[2398,.001,.116]]){
    pulse(at+.018,.94,freq,a*strength,.0027,decay,p,p,.53)
  }
}
drop(contact,1,1)
drop(contact+.644,.16,1.43)
// 6. The long scrape follows the skier's compression on the outside edge.
const load=t=>.08+.83*gauss((t-1.382)/.351)+.25*gauss((t-.18)/.263)+.23*gauss((t-2.42)/.255)
const carve=t=>env(t,2.94,.067,.57)*load(t)
air(ice,2.94,247,.8,.041,.24,.59,carve,.44)
air(ice,2.94,1265,.9,.019,.26,.62,carve,.36)
air(ice,2.94,5071,1.08,.013,.24,.71,t=>carve(t)*(.77+.18*cos(32*t)+.16*sin(51*t)))
air(ice-.24,3.92,84,.85,.033,-.48,.69,t=>env(t,3.92,1.3,1.26))
for(let i=0;i<110;i++){
  const t=.15+2.48*dice(),a=.034*load(t)*dice()
  air(ice+t,.068,2200+4300*dice(),1.5,a,.3,.6,t=>step(0,.0008,t)*exp(-t/.009))
}
// 7. The atmosphere gives way to the score. Wind returns with the dunes.
air(dawn-.3,2.33,61,1.5,.022,.14,.03,t=>env(t,2.33,.77,1.46))
for(const side of [-.81,.81]){
  air(19.72,1.34,166,1.12,.013,side,side,t=>env(t,1.34,.84,.48))
  air(19.72,1.34,1480,1.6,.0045,side,side,t=>env(t,1.34,.84,.48))
}

// D - A - E opens out to an F-sharp in the dawn. The rest at the cup
// leaves the small contact sound audible without exaggerating its level.
for(const p of [
  [0,5.55,38,.078,1.56,1.64,.22],[.21,5.44,57,.038,2.42,1.62],
  [2.36,4.82,64,.021,2.25,1.83],[3.61,4.3,35,.075,1.17,1.45,.21],
  [4.06,4.56,54,.051,1.36,2.52],[6.25,5.13,43,.074,1.52,1.99,.36],
  [6.54,5.62,62,.043,1.69,2.08],[7.66,4.17,57,.038,1.48,1.42],
  [9.32,3.89,40,.063,1.38,1.42,.24],[9.91,3.24,59,.034,1.19,1.53,.68],
  [14.42,3.78,45,.054,1.21,1.48,.29],[14.89,3.43,52,.038,1.1,1.37],
  [15.37,4.51,57,.038,1.52,1.77],[16.39,4.57,38,.098,1.43,1.57,.27],
  [16.59,4.22,54,.071,1.33,1.99],[16.82,3.69,62,.047,1.51,1.68],
  [17.25,3.61,69,.029,1.07,1.69,.59],[17.77,3.12,76,.016,1.32,1.57,.62]
]) bloom(...p)
for(const p of [
  [.23,50,.136,-.21],[1.45,57,.092,.08],[2.61,64,.077,.27],[3.79,66,.043,-.13],
  [5.08,59,.073,-.17],[6.97,62,.105,.09],[8.12,69,.066,.21],
  [9.3,66,.042,-.11],[10.11,64,.094,-.14],[11.26,59,.064,.22],
  [14.83,57,.083,.23],[15.69,64,.058,.08],[16.66,69,.063,-.21],
  [17.4,50,.126,-.07],[17.43,66,.086,.21],[18.32,76,.036,.27],[19.49,69,.027,-.21]
]) felt(...p)
ambience()
const stereo=new Float32Array(2*N)
let peak=0,power=0
for(let c=0;c<2;c++){
  let dc=0
  for(let i=0;i<N;i++){
    const s=direct[c][i]
    dc+=.0031*(s-dc)
    const v=stereo[i*2+c]=Math.tanh(1.31*(s-dc))*env(i/rate,length,.109,.469)
    power+=v*v; peak=Math.max(peak,Math.abs(v))
  }
}
const gain=Math.min(.79/peak,.118/sqrt(power/(2*N)))
if(!Number.isFinite(gain))throw Error('Invalid sample')
for(let i=0;i<stereo.length;i++)stereo[i]*=gain
console.log('48 kHz stereo',N,'samples per channel, peak',20*Math.log10(peak*gain),'dBFS')
function ff(args,input){
  const r=spawnSync(ffmpeg,['-loglevel','error','-y',...args],{input,windowsHide:true})
  if(r.status!==0)throw r.error||Error(r.stderr)
}
ff(['-f','f32le','-ar',String(rate),'-ac','2','-i','pipe:0','-c:a','pcm_s24le','KnowAI-stereo.wav'],Buffer.from(stereo.buffer))
if(!process.argv.includes('--audio-only')) for(const [src,dest] of [['KnowAI-master.mp4','KnowAI-premiere.mp4'],['horizon.mp4','KnowAI-review.mp4']]){
  if(fs.existsSync(src))ff(['-i',src,'-i','KnowAI-stereo.wav','-map','0:v','-map','1:a','-c:v','copy',
    '-c:a','aac','-b:a','256k','-movflags','+faststart','-metadata','title=KnowAI · Horizon',dest])
}
