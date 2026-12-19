// The last second is shared by the end and the beginning of the take.
// Render a *negative-time* walk with precisely the same stride, wind seeds
// and lantern phase. Its actual next exposure is frame 0 of the film.
static C leadIn[1920*1080];
inline void dawnBridge(){
  constexpr float overlap=1.05f;
  const float exposureTime=sec-span(6);
  if(exposureTime<=-overlap)return;
  const float phase=1+exposureTime/overlap;
  // Store the developed planet in the output buffer temporarily.
  encode(0,H);
  __builtin_memcpy(frame,leadIn,W*H*sizeof(C));
  scene=0;
  sec=exposureTime;
  progress=sec/span(0);
  subject=position(0,sec);
  sand();mirror();
  // Two atmospheric passes travel east. The silhouettes, thin horizon and
  // foreground sand come into focus at different depths, with a warm rim.
  for(int i=0;i<W;i++){
    float x=(i+.5f)*inv,u=x/1600.f;
    float edge=arc(x);
    float airWeight=step(.02f+.17f*u,.71f+.24f*u,phase);
    float groundWeight=step(.24f+.265f*u,.69f+.303f*u,phase);
    float centre=step(.26f+.33f*u,.61f+.37f*u,phase);
    for(int j=0;j<H;j++){
      int k=j*W+i;
      float y=(j+.5f)*inv,d=y-edge;
      C night={(float)raw[3*k],(float)raw[3*k+1],(float)raw[3*k+2]};
      C day=frame[k];
      float horizon=soft(d/40.f);
      float local=mix(airWeight,groundWeight,step(-29,85,d));
      local=mix(local,centre,step(76,13,fabsf(d)));
      // The morning haze masks the change of scale without a white flash.
      float heat=local*(1-local)*horizon;
      C result=mix(night,day,local);
      result+=C{152,72,3}*heat;
      frame[k]=result;
    }
  }
  scene=6;
  sec=exposureTime+span(6);
  progress=sec/span(6);
  subject=position(6,sec);
}
