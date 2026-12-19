// Distances are fractions of the active gate, not of the raw film plate.
// Integral of a cubic change in speed. Acceleration vanishes at both boundaries.
inline float ramp(float t,float length){
  if(t<=0)return 0;
  if(t>=length)return t-.5f*length;
  float z=t/length;
  return length*z*z*z*(1-.5f*z);
}
constexpr float walkRate=.085f/4.2f;
constexpr float trainRate=(.205f-.20f*walkRate)/(2.8f-.20f);
constexpr float boatRate=(.148f-.675f*trainRate)/(3.f-.675f);
constexpr float beadRate=.038f;
constexpr float flightRate=(.123f-.25f*boatRate-.45f*beadRate)/(2.6f-.25f-.45f);
constexpr float exitRate=.054f;
constexpr float stations[8]={.095f,.180f,.385f,.533f,.656f,.7396f,.8592f,1.0536f};
inline float gate(float v){return portrait?350.f+900.f*v:1600.f*v;}
inline float scaleGate(){return portrait?900.f:1600.f;}
inline float travel(int shot,float t){
  switch(shot){
    case 0: return walkRate*t;
    // The train is moving at cruising speed. The tracking camera releases
    // it over the first 0.4s. Absolutely no ease-out on the viaduct.
    case 1: return walkRate*t+(trainRate-walkRate)*ramp(t,.40f);
    case 2: return trainRate*t+(boatRate-trainRate)*ramp(t,1.35f);
    case 3: return boatRate*t+(flightRate-boatRate)*ramp(t,.50f)
                           +(beadRate-flightRate)*ramp(t-1.70f,.90f);
    case 4: return beadRate*t;
    case 5: return beadRate*t+(exitRate-beadRate)*ramp(t,2.60f);
    default:return exitRate*t;
  }
}
inline float position(int shot,float t){return gate(stations[shot]+travel(shot,t));}
inline float joinLight(){
  return max(step(.29f,0,sec),step(.29f,0,span(scene)-sec));
}
inline void catchlight(float x,float y,float exposure,float scale=1){
  float bridge=joinLight();
  float strength=mix(exposure,.82f,bridge);
  scale=mix(scale,.96f,bridge);
  glow(x,y,27*scale,21*scale,{255,105,19},.238f*strength);
  glow(x,y,11*scale,8*scale,{255,128,23},.61f*strength);
  glow(x,y,4*scale,3.2f*scale,{255,172,56},1.14f*strength);
  glow(x,y,1.81f*scale,1.56f*scale,{255,251,200},2.21f*strength);
}
inline void mirror(){
  for(int j=0;j<H;j++){
    C *p=frame+j*W;
    for(int i=0;i<W/2;i++){
      C a=p[i];p[i]=p[W-1-i];p[W-1-i]=a;
    }
  }
}
