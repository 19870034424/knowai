// Warm directional backlight through three depths of turbulent steam.
inline float vapor(float u,float v,float t,float seed){
  float a=fb(.012f*u+seed,.012f*v-1.03f*t);
  float b=fb(.019f*u-1.61f*a,.018f*v-.66f*t-7.1f-seed);
  float q=fb(.038f*u-1.64f*b+seed,.02f*v+1.31f*a-.49f*t);
  float r=fb(.014f*u-.4f*q,.006f*v-1.3f*t+b);
  float vol=step(-.82f,.82f,r+.21f*q);
  float distance=fabsf(u+.13f*v-28*a-17*b-5*q);
  float body=soft(distance/(55+.13f*v));
  float wisp=bell(distance/(17+.023f*v+5*a));
  float ribbon=bell(distance/(6.22f+3*b));
  return (.43f*body+.58f*wisp+.24f*ribbon)*vol*(.72f+.38f*q);
}
inline void steam(){
  for(int j=(int)(216*mul);j<(int)(685*mul);j++){
    for(int i=0;i<W;i++){
      float x=(i+.5f)*inv,y=(j+.5f)*inv;
      float v=arc(x)+149-y;
      if(v<0||v>426)continue;
      float lift=step(0,125,v)*step(425,153,v);
      float density=0;
      for(int k=0;k<5;k++){
        float anchor=167+k*249+147*sinf(k*1.54f);
        float u=x-anchor-31*sinf((v*.018f-sec*1.95f)+k*.88f)-v*.38f;
        if(fabsf(u)>(149+v*.28f))continue;
        float taper=step(149+v*.28f,61,fabsf(u));
        density+=vapor(u,v,sec*(1.14f+.09f*k),k*13.4f+41)*taper*(k==1?.51f:k==2?1.41f:1.05f-k*.18f);
      }
      C &p=frame[j*W+i];
      float power=density*lift;
      p+=C{183,138,104}*(power*.40f);
    }
  }
  Rng r={8510};
  for(int i=0;i<139;i++){
    float x=1600-r.r()*1230+(9+r.s()*6)*sec,y=frac(r.r()-sec*(.032f+r.s()*.011f))*722-52;
    float sz=.43f+sq(r.r())*2.15f;
    glow(x,y,sz,sz,{255,184,106},.36f*r.r()*step(560,410,y)*step(300,1199,x));
  }
}
// Parametric macro lens. One bead only, including the thin neck during release.
// A spherical refractor is lit by the same upper-left window as the plate.
// Local x is mirrored at the end of the shot.
const float releaseTime=34.5f/fps;
const float contactTime=66.5f/fps;
const float dropRadius=15.4f;
struct Pour{
  float x,y,rx,ry,hitX,hitY,wet,age,neck,contactSpeed;
};
inline Pour pourAt(float t){
  float age=t-contactTime;
  float x=1600-position(4,t);
  float hitX=1600-position(4,contactTime);
  float hitY=arc(hitX)+181;
  float edge=arc(x);
  float roll=step(.073f,.297f,t);
  float slip=step(.22f,.60f,t);
  float releaseX=1600-position(4,releaseTime);
  float releaseY=arc(releaseX)+20;
  float stretch=step(.232f,.536f,t)*step(.679f,.542f,t);
  float wet=step(.05f,.24f,t);
  float neck=step(.25f,.51f,t)*step(.618f,.551f,t);
  float dt=t-releaseTime, flight=contactTime-releaseTime;
  float vy=132.0f-grade(releaseX)*beadRate*scaleGate();
  float gravity=2*(hitY-dropRadius-releaseY-vy*flight)/sq(flight);
  float y=releaseY+vy*dt+.5f*gravity*dt*dt;
  if(dt<0){
    // Contact angle opens as the centre of mass crosses the edge.
    float a=sat((t-.168f)/(releaseTime-.168f));
    float off=mix(-11.9f,-13.f,roll)+.36f*sinf(21*t)*roll*(1-a);
    y=edge+mix(off,20.f,smooth(a))-132.f*(releaseTime-.168f)*a*a*(1-a);
  }
  float vibration=dt>0?.095f*sinf(36.f*dt)*expn(4.1f*dt)*step(contactTime,contactTime-.077f,t):0;
  float aspect=.81f+.19f*slip+.29f*stretch+vibration+.17f*neck;
  float ry=dropRadius*aspect;
  float rx=dropRadius/sqrtf(aspect);
  return {x,y,rx,ry,hitX,hitY,wet,age,neck,vy+gravity*flight};
}
inline C beadOptics(float cx,float cy,float u,float v,float pulse){
  float m=sq(u)+sq(v),z=sqrtf(max(.0f,1-m));
  float radius=sqrtf(m);
  // Trace the reflected window and the inverted, refracted room.
  float k=126.f/(z+.24f);
  C room=still(cx-u*k,cy-v*k);
  C reflected=still(cx+490*u*z,cy+330*v*z);
  u=-u;  // Match the reflected window to the actual light side.
  float fresnel=.022f+.975f*sq(sq(1-z))*(1-z);
  C body=room*C{.82f,.67f,.56f}+C{32,11,2};
  body+=C{125,63,9}*bell((v+.62f-.14f*u)*6.9f);
  body=mix(body,reflected*.76f+C{75,38,12},fresnel);
  // Thick dark edge, internal caustic and two small, sharp window glints.
  body*=1-.59f*bell((radius-.91f)*19);
  body+=C{318,223,91}*(gauss((u-.32f)*2.13f,(v-.53f-.14f*u)*5.85f)*(.8f+.2f*pulse));
  body+=C{224,158,47}*(bell((radius-.78f)*18)*step(-.4f,.63f,v));
  body+=C{221,164,63}*(bell((radius-.965f)*34)*(.54f-.36f*u+.16f*v));
  float gx=u+.46f+.08f*pulse, gy=v+.53f+.11f*u;
  float window=step(.25f,.125f,fabsf(gx))*step(.15f,.067f,fabsf(gy));
  body+=C{436,349,192}*(window*(.6f+.4f*step(.014f,.061f,fabsf(gx-.055f))));
  body+=C{192,117,59}*gauss(gx*2.63f,gy*4);
  body+=C{183,114,42}*gauss((u+.61f)*9,(v-.04f)*11);
  return body;
}
inline void beadReflection(Pour q){
  if(q.age>=.046f)return;
  float gap=max(0.f,q.hitY-q.y-q.ry);
  // The reflected image lies behind the plane of focus by twice the gap.
  // Preserve the energy of the blurred light, not a crisp out-of-focus ring.
  float sharp=step(57,1,gap);
  float a=step(151,7,gap)*step(.031f,0,q.age);
  if(a<=0)return;
  float x=q.x,y=2*q.hitY-q.y;
  float r=q.rx*(1+.00092f*gap), h=q.ry;
  float softness=1.64f+gap*.157f;
  rect(x-r-softness*2,y-h-softness*2,x+r+softness*2,y+h+softness*2,[&](C &p,float ix,float iy){
    if(iy<q.hitY)return;
    float dx=(ix-x)/(r+.35f*softness),dy=(iy-y)/(h+.6f*softness);
    float dist=sqrtf(dx*dx+dy*dy);
    float mask=step(1+softness/r,.74f,dist);
    float glint=gauss((dx+.39f)*(1.76f+1.36f*sharp),(dy-.46f)*(1.67f+2.34f*sharp));
    float crescent=bell((dist-.82f)*(2.14f+6.2f*sharp))*step(.24f,-.58f,dy);
    C low=p+C{63,36,9}*gauss(dx*1.58f,dy*1.64f);
    C high=C{52,16,4}+C{173,113,47}*glint+C{213,131,45}*crescent;
    high+=C{79,48,21}*(bell((dist-.96f)*13.f)*sharp);
    alpha(p,mix(low,high,sharp),a*mask*.53f);
  });
  // Only the mirror image precedes contact. A prematurely bright caustic
  // or dark ring can read as a second, unmotivated splash.
  if(q.age>=0)glow(x-8,q.hitY+2,14,1.92f,{254,169,70},a*.38f);
}
inline void glassBead(Pour q){
  float rim=arc(q.x);
  float press=step(.41f,.115f,sec);
  float pulse=sinf(sec*11.24f);
  if(q.age>0){
    // The transmitted cap is clipped by the actual contact plane.
    float submerge=sat(q.age*q.contactSpeed/(2*dropRadius));
    q.rx*=1+.38f*submerge;q.ry*=1-.22f*submerge;
    q.y=q.hitY-dropRadius+q.age*q.contactSpeed*.84f;
    if(q.y-q.ry>=q.hitY)return;
  }
  if(press>.0001f){
    oval(q.x,rim+.31f,17,2.66f,{53,15,1},.85f*press,grade(q.x));
    glow(q.x,rim+.5f,26,3.8f,{255,138,35},.46f*press);
  }
  // A filament holds the liquid to the cup for a few frames, then pinches off.
  if(q.neck>0){
    float rootX=q.x+q.neck*2.12f;
    float bottom=q.y-q.ry*.56f;
    if(bottom>rim-.15f){
      rect(rootX-14,rim-1,rootX+14,bottom+2,[&](C &p,float x,float y){
        float z=sat((y-rim)/(bottom-rim+.2f));
        float half=q.neck*(1.91f+4.31f*sq(2*z-1));
        float edge=x-mix(rootX,q.x,z);
        float mask=step(half+inv,half-inv,fabsf(edge));
        C c=C{94,42,7}+C{209,142,57}*bell((edge+.54f*half)*.89f);
        alpha(p,c,q.neck*mask);
      });
    }
  }
  float blur=step(.56f,1.04f,sec)*step(.062f,.013f,q.age);
  float ax=q.rx+4,ay=q.ry+5;
  rect(q.x-ax,q.y-ay,q.x+ax,q.y+ay,[&](C &p,float x,float y){
    if(y>=q.hitY+.1f)return;
    float u0=(x-q.x)/q.rx;
    float v=(y-q.y)/q.ry;
    float skew=q.neck*step(-.03f,-1.f,v);
    float u=(u0-.18f*skew)*(1+.56f*skew);
    float r=sqrtf(u*u+v*v);
    if(r>1.35f)return;
    float edge=.96f*inv+blur*(.46f+fabsf(v)*1.81f);
    float mask=sat(.5f+(1-r)*q.rx/edge);
    if(mask<=0)return;
    C body=beadOptics(q.x,q.y,u,v,pulse);
    float wet=step(.32f,.03f,sec);
    body+=C{188,122,59}*(wet*gauss(u*3.8f,v*4.0f));
    alpha(p,body,mask);
  });
  glow(q.x,q.y,q.rx*1.6f,q.ry*1.4f,{254,112,21},.16f*step(.046f,-.02f,q.age));
  glow(q.x+q.rx*.45f,q.y-q.ry*.53f,3.94f,2.57f,{254,206,116},.47f*step(.023f,0,q.age));
  if(sec<.39f)catchlight(q.x,q.y,.72f*step(.39f,.015f,sec),.93f);
}
