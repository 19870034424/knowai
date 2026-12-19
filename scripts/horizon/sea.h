#include "swell.h"
void sailboat(){
  float x=sailX(),y=sailY();
  float roll=pitch();
  auto local=[&](float u,float v){return Vec{x-u-roll*v,y+v-roll*u};};
  C hull={22,22,31},wire={46,39,40},canvas={200,141,87},sunlit={255,213,143};
  Rng r={917694};
  // Two curving diverging arms of the wake.
  for(int i=0;i<996;i++){
    float behind=r.r();
    float delta=frac(behind+trainRate*scaleGate()*sec/139.f);
    float foam=.8f*step(1.07f,.04f,delta);
    float u=-29+139*delta,v=(delta*(i%2?11.1f:-3.1f)+r.s()*2.48f+1.16f*sinf(12.7f*delta+2*sec))*step(0,18,u+35);
    Vec q=local(u,v);
    q.y=mix(q.y,arc(q.x)+4.09f+v+.7f*sinf(3.19f*sec),step(7,53,u));
    line(q,q+Vec{r.r()*4.f,.16f},.42f,.21f,{248,202,150},foam*r.r()*.64f);
  }
  // Dark varnished hull with a fine white gunwale and low deckhouse.
  Vec a=local(-38,-8.1f),b=local(-27,-.61f),c=local(24,.16f),d=local(31,-6.49f);
  quad(a,b,c,d,hull);
  line(a,d,.98f,.73f,{239,166,93});
  line(local(-22,-4.9f),local(23,-4.1f),.58f,.54f,{88,56,38});
  line(local(-18,-6.14f),local(13,-6.1f),1.1f,1.84f,hull);
  quad(local(-9,-7.4f),local(-6,-11),local(9,-11),local(11,-6.5f),wire);
  for(int k=0;k<4;k++)line(local(-5+k*3.4f,-9.3f),local(-3+k*3.4f,-9.3f),.52f,.54f,{227,157,93});
  line(local(-35,-7.3f),local(-3,-77.4f),.34f,.31f,wire,.84f);
  line(local(-3,-79.4f),local(27,-6.7f),.37f,.32f,wire,.91f);
  line(local(-3,-81.2f),local(-3,-8),.62f,.85f,hull);
  line(local(-8,-54.4f),local(2.5f,-54.4f),.45f,.41f,hull);
  // A curved leech with a changing draft. Shade using the sail's cylindrical cross sections.
  rect(x-53,y-83,x+51,y-11,[&](C &p,float ix,float iy){
    float a=1/(1+roll*roll);
    float u=(-(ix-x)-roll*(iy-y))*a,h=(-(iy-y)+(ix-x)*roll)*a;
    bool front=u<-3;
    float k=(h-(front?12.2f:15.1f))/(front?55.7f:62.4f);
    float envelope=4*k*(1-k);
    float foot=front?-32.8f:22.77f,head=front?-5.4f:-1.7f;
    float gust=.74f*sinf(sec*5.82f+k*4.4f)+.29f*sinf(sec*12.3f-k*7.71f);
    float outside=mix(foot,head,k)+(front?-1.51f-.65f*gust:2.34f+.84f*gust)*envelope;
    float inside=head+(front?-1.1f:.01f)+envelope*(front?-1.8f:.56f);
    float mask=front?min(u-outside,inside-u):min(u-inside,outside-u);
    float s=sat((u-inside)/((outside-inside)+.0001f));
    float raised=(front?2.f:1.3f)*4*s*(1-s)+s*(front?-.5f:1.7f);
    float top=min(mask,min(k*58-raised,(1-k)*58));
    if(top<-.6f)return;
    float wave=.56f+.12f*sinf(sec*3.12f+k*5.24f)+.19f*k+.066f*gust;
    C sail=front?mix(C{158,83,47},C{255,212,138},sat(.18f+s*wave*1.47f)):mix(C{241,180,111},C{114,56,43},sat(s*wave*1.6f));
    float seam=frac((h+.8f*s)*.126f);
    sail*=.93f+.055f*fabsf(s-.5f)+.09f*step(0,.16f,seam);
    sail*=1-.214f*joinLight()*step(.55f,0,k);
    sail*=1-.057f*sinf(6.5f*s+10.f*k+1.32f*gust)*envelope;
    if(mask<.83f)sail=mix(sail,front?sunlit:wire,.5f);
    alpha(p,sail,sat(top+.5f));
  });
  line(local(-3,-14.8f),local(23,-16.3f),.65f,.44f,hull);
  Vec flag=local(-3,-79);
  Vec tail=flag+Vec{-4.15f,-.56f+.64f*sinf(sec*12.14f)};
  line(flag,tail,1.42f,1.06f,{175,50,19});
  line(tail,flag+Vec{-7.15f,1.12f*sinf(sec*12.14f-1.54f)},1.06f,.34f,{184,57,25});
  // Small ballistic spray at the cutwater. The pulse is strongest as the
  // bow pitches down. These particles are born on the waterline.
  float pressure=.65f+.26f*cosf(sec*3.04f+.78f);
  for(int n=0;n<128;n++){
    float age=frac(r.r()+sec*(2.2f+.91f*r.r()));
    float aft=age*(11+22*r.r());
    Vec q=local(-29+aft,.46f-23*r.r()*pressure*age*(1-age));
    float size=.25f+.43f*r.r();
    line(q,q+Vec{-1.28f,.56f*(2*age-1)},size,.09f,{255,224,189},.62f*(1-age));
  }
  // Rim of foam in front of the hull, and the small navigation light.
  for(int i=0;i<120;i++){
    float loc=r.r()*58-32;
    Vec q=local(loc,.76f+.61f*cosf(4*sec+.41f*loc)+r.s());
    line(q,q+Vec{1.64f,.17f},.44f,.27f,sunlit,r.r()*.62f);
  }
  Vec lamp=local(-36.96f,-14.1f);
  line(local(-35,-7),lamp,.51f,.33f,hull);
  line(local(-28,-8),lamp,.32f,.21f,hull,.75f);
  glow(x+33,y-3,7,3,{232,121,27},.43f);
  catchlight(lamp.x,lamp.y,.85f);
}
void sea(){
  // Track a distant sky dome and a much closer moving ocean separately.
  float shift=trackingPan()*1102.f-56.f;
  for(int i=0;i<W;i++){
    float x=(i+.5f)*inv,edge=arc(x),u=800+(x-800)*.91f+shift;
    float away=arc(u);
    for(int j=int((edge-192)*mul);j<int(edge*mul);j++){
      float d=(j+.5f)*inv-edge;
      C& p=frame[j*W+i];
      p=mix(p,still(u,away+d),step(-192,-98,d)*step(-1,-9,d));
    }
  }
  waves();
  sailboat();
  float sx=subject;
  glow(sx,arc(sx),92,31,{255,109,54},.116f-.079f*joinLight());
  glow(sx,arc(sx)+5,14,2,{255,158,88},.22f-.13f*joinLight());
}
