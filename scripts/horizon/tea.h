#include "condensation.h"
// Rack focus between the distant decorated rim and the collision plane.
// The two optical layers share a static, separably filtered plate.
static C softened[1920*1080];
inline void focusPlate(){
  float gates[19];
  int r=max(3,min(9,int(7.2f*mul+.5f)));
  float weight=0;
  for(int i=-r;i<=r;i++){gates[i+r]=bell(float(i)*1.64f/r);weight+=gates[i+r];}
  for(int i=0;i<2*r+1;i++)gates[i]/=weight;
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){
    C sum=black;
    for(int k=-r;k<=r;k++)sum+=base[y*W+max(0,min(W-1,x+k))]*gates[k+r];
    frame[y*W+x]=sum;
  }
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){
    C sum=black;
    for(int k=-r;k<=r;k++)sum+=frame[max(0,min(H-1,y+k))*W+x]*gates[k+r];
    softened[y*W+x]=sum;
  }
}
inline void rackFocus(){
  float plane=step(.245f,.926f,sec)*step(2.185f,1.622f,sec);
  for(int x=0;x<W;x++){
    float u=(x+.5f)*inv,y0=arc(u);
    for(int y=int((y0-25)*mul);y<H;y++){
      float d=(y+.5f)*inv-y0;
      float ceramic=step(-11,2,d)*step(121,81,d);
      float liquid=step(86,158,d)*step(320,216,d);
      float defocus=sat(.085f+ceramic*(.25f+.64f*plane)+liquid*.78f*(1-plane));
      C& p=frame[y*W+x];
      p=mix(p,softened[y*W+x],defocus);
      p*=1-.14f*ceramic*plane;
    }
  }
}
// A radial macro free surface viewed at grazing incidence.
// The impact event is the first tangent of the lower pole and the plane.
// Everything is sampled from this single clock, including the incident reflection.
constexpr float tiltPlane=.245f;
inline float heightOfRing(float r,float t){
  if(t<=0)return 0;
  float cavity=-17.6f*bell((t-.076f)*13.7f)*bell(r/(11.f+min(t,.13f)*84.f));
  float crown=10.4f*bell((r-12-128*t)/(4.45f+23*t))*bell((t-.101f)*11.4f);
  float jet=28.6f*bell((t-.294f)*12.87f)*(.78f*bell(r/(8.0f+51*fabsf(t-.294f)))+.22f*bell(r/23.f));
  float collapse=-6.4f*bell((t-.451f)*13)*bell(r/15);
  // Leading capillary packet and a slower gravity component. No pre-echo.
  float front=378*t+7;
  float width=27+38*t;
  float phase=(r-front)/width;
  float energy=1/(1+2.9f*t);
  float wave=5.83f*energy*bell(.74f*phase)*cosf(3.19f*phase+.127f*sq(phase));
  float wake=(r-228*t+4)/(24+25*t);
  wave+=3.91f*energy*bell(.77f*wake)*cosf(2.91f*wake+.44f);
  float delayed=(r-305*(t-.321f))/(24+27*t);
  wave+=3.35f*energy*step(.298f,.511f,t)*bell(.88f*delayed)*cosf(3.36f*delayed);
  // The tip falls back under gravity, causing a much smaller, delayed ring.
  float dt=t-.644f;
  float echo=step(0,.062f,dt)*expn(7*fabsf(dt))*bell((r-244*dt)/19)*cosf((r-244*dt)*.206f);
  return (cavity+crown+jet+collapse+1.58f*echo+step(0,29,r)*wave*step(.02f,.184f,t))*step(0,.063f,t);
}
inline C reflectedTea(float x,float y,float dx,float dz,float h,float weight){
  // Refract the actual ceramic/window plate along the surface normal. Where a
  // steep surface faces away from the window it reflects the dark ceiling.
  C rest=still(x,y);
  float len=1/(1+sq(dx)+sq(dz));
  float glance=(tiltPlane+dz)*len;
  float u=x-202*dx*glance,v=y-81*(glance-tiltPlane);
  C transmitted=still(u,v);
  float window=step(703,1319,u);
  dx=-dx;
  float light=step(-.05f,.142f,glance);
  float rim=step(.32f,.57f,glance);
  float rise=step(1,14,h);
  C c=transmitted*(.53f+.47f*light-.235f*rim);
  c+=C{94,47,7}*(.16f+.43f*window)*step(.22f,.14f,glance);
  float normal=step(-.068f,.108f,dz);
  c*=.62f+.54f*normal;
  c+=C{68,24,5}*rise*step(-.26f,.04f,dx);
  c+=C{25,26,36}*(1-light)*(.7f+.28f*step(-.26f,.05f,dx));
  float sky=soft(13.f*(glance-.117f))*soft(4.6f*(dx+.147f));
  float spec=soft(33.f*(glance-.137f))*soft(6.26f*(dx+.12f));
  float edge=soft(46.f*(glance-.295f))*soft(3.67f*(dx-.135f));
  c+=C{148,78,18}*((.57f+.49f*window)*sky+.6f*rise);
  c+=C{211,160,84}*(.50f*spec+.34f*edge);
  c+=C{254,204,108}*(rise*soft(dx*2.57f)*step(.36f,.06f,glance));
  float grazing=limit(.30f,1.f,.62f-.36f*dx+.15f*window+.21f*rise);
  return mix(rest,c,weight*grazing);
}
inline void expandingWave(Pour q){
  if(q.age<=0)return;
  float t=q.age;
  static float height[4002],slope[4002];
  int high=min(4000,int((378*t+121+105*t)*4));
  for(int i=0;i<=high+1;i++){
    height[i]=heightOfRing(.25f*i,t);
    if(i)slope[i-1]=4.f*(height[i]-height[i-1]);
  }
  float radius=high*.25f;
  float cx=q.hitX,cy=q.hitY;
  // The small horizontal impulse follows the bead, then quickly dissipates.
  float impulse=beadRate*scaleGate()*.067f*(1-expn(t/.092f));
  for(int i=max(0,int((cx-radius)*mul)-1);i<min(W,int((cx+radius)*mul)+1);i++){
    float x=(i+.5f)*inv,u=x-cx;
    float inner=arc(x)+91;
    float top=min(903.f,cy+radius*tiltPlane+2);
    float bottom=max(inner-1,cy-radius*tiltPlane-2);
    int last=min(H,(int)ceilf(top*mul-.5f));
    float prev=top*mul;
    C prior=still(x,top);
    for(float v=top;v>=bottom;v-=inv*.38f){
      float z=(v-cy)/tiltPlane;
      float ru=u+impulse*bell(z/75)*bell(u/75);
      float r=sqrtf(ru*ru+z*z+.0016f);
      float side=ru/r,near=z/r;
      float broken=step(159,24,r)*step(.232f,.14f,t);
      // Preserve axial symmetry in the far field and break only the crown.
      float lobes=broken*(.67f*noise(.28f*u,.27f*z)+.44f*noise(.433f*u,.404f*z));
      float rr=r+r*.011f*noise(.009f*u,.012f*z)+1.75f*lobes;
      rr+=step(20,110,r)*2.2f*(.37f*side-.54f*near+1.6f*side*near);
      rr=limit(0,(high-1)*.25f,rr);
      int k=int(rr*4); float f=rr*4-k;
      float wave=mix(height[k],height[k+1],f);
      float h=wave*(1.f+.27f*lobes*step(2,10,wave));
      float yh=(v-h)*mul;
      if(yh>=prev)continue;
      float dh=mix(slope[k],slope[k+1],f);
      float activity=step(.003f,.103f,fabsf(dh)+.025f*fabsf(h))*step(inner,inner+24,v);
      int first=min(last,(int)ceilf(yh-.5f));
      C shade=activity>.00002f?reflectedTea(x,v-h,side*dh,near*dh,h,activity):still(x,v);
      if(activity>.00002f){
        for(int j=first;j<last;j++){
          frame[j*W+i]=mix(shade,prior,sat((j+.5f-yh)/max(.002f,prev-yh)));
        }
      }
      last=first;prev=yh;prior=shade;
    }
  }
  // Small detached cap of the rebound, launched from the centre of the jet.
  if(t>.273f&&t<.67f){
    float d=t-.273f,g=720;
    float x=cx-impulse-4.5f*d;
    float y=cy-27.1f-69*d+.5f*g*d*d;
    float life=step(.273f,.316f,t)*step(cy+.81f,cy-2.6f,y);
    float rad=(2.9f+.42f*sinf(31.f*d))*life;
    if(rad>.1f){
      rect(x-rad-1,y-1.24f*rad-1,x+rad+1,min(cy,y+1.24f*rad+1),[&](C &p,float px,float py){
        if(py>=cy)return;
        float u=(px-x)/rad,v=(py-y)/(1.24f*rad);
        float glass=sat(.5f+(1-sqrtf(u*u+v*v))*rad*mul);
        C c=C{119,51,12}+C{161,127,76}*gauss((u-.26f)*1.21f,(v+.18f)*1.17f);
        alpha(p,c,glass);
      });
      glow(x+.46f*rad,y-.67f*rad,1.5f,.84f,{254,230,145},life);
    }
  }
}
inline void wetRim(Pour q){
  float t=q.age;
  float x=1600-position(4,min(.545f,sec));
  float trace=step(0,.28f,sec)*step(1.55f,.45f,sec);
  for(int k=0;k<31;k++){
    float u=x+2.5f*k;
    float strength=step(29,0,k)*(.14f+.37f*rnd(k+221))*trace;
    glow(u,arc(u)-.24f,2.3f,.74f,{242,182,57},strength);
  }
  // A reflection on the wet lip catches the raking light once the wave
  // reaches the back of the cup. The bead does not hover or reappear.
  float u=1600-subject,v=arc(u);
  float returnLight=step(.533f,1.078f,t);
  glow(u,v,17.5f,2.2f,{241,153,66},.25f*step(.32f,.81f,sec)*step(2.2f,1.97f,sec));
  if(returnLight>0){
    float rise=step(.745f,1.055f,t);
    float spill=returnLight*(1-.86f*step(.84f,1.083f,t));
    glow(u,v+20*(1-rise),69,35,{240,123,21},.24f*spill);
    glow(u,v-1.5f,34,4.9f,{251,173,53},.76f*spill);
    glow(u,v-3,8,4.2f,{251,128,32},.56f*spill);
    // Pin the specular to the bevel itself. Its elevation is matched by
    // the skier's glove brushing the snow on the very next exposure.
    glow(u,v-1.8f,3.7f,7,{255,173,68},.22f*rise*spill);
    catchlight(u,v-1.22f-1.53f*rise,.78f*rise,.9f);
  }
}
void tea(){
  Pour q=pourAt(sec);
  rackFocus();
  beadReflection(q);
  glassBead(q);
  expandingWave(q);
  wetRim(q);
  steam();
}
