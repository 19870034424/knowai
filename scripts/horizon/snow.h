// A long exposure of the northern sky over a winter cabin.
C luminousSky(float x,float y,float t){
  C light={0,0,0};
  for(int layer=0;layer<2;layer++){
    float u=x+.226f*(y-363)+.0007f*(800-x)*(y-290)+38*layer;
    float v=u*.0042f+.41f*t+layer*2.81f;
    float curl=.86f*sinf(v+1.37f*sinf(v*.93f+.19f*t));
    float baseY=371+56*layer+43*curl+38*sinf(u*.0083f+.62f*t-layer*.79f);
    float vertical=baseY-y;
    float fall=step(-34,9,vertical)*expn(max(0.f,vertical)*.012f);
    if(fall<.003f)continue;
    float falloff=step(490,380,y)*step(60,262,y);
    float structure=fb(.0057f*u+.86f*layer,.51f*t);
    float shades=noise(.029f*u+.68f*t,layer+.39f*t);
    float beam=noise(.088f*u+.56f*t,vertical*.003f-t*.37f);
    float density=(.97f-.24f*layer)*(.41f+.59f*step(-.47f,.52f,structure))*(.9f+.19f*shades+.08f*beam);
    float intensity=fall*falloff*density*(.73f+.41f*step(754,178,fabsf(x-1151)));
    C gas=mix(C{28,136,88},C{22,91,107},step(0,111,vertical));
    gas=mix(gas,C{64,53,134},step(87,184,vertical));
    light+=gas*intensity;
  }
  return light;
}
#include "carve.h"
void snow(){
  float t=sec;
  for(int i=0;i<W;i++){
    float x=(i+.5f)*inv,e=arc(x);
    float corona=step(-.62f,.79f,fb(.004f*x-.71f*t,t*.73f+51));
    for(int j=int(48*mul);j<H;j++){
      float y=(j+.5f)*inv;
      C &p=frame[j*W+i];
      if(y<e-1){
        float mask=step(11,-44,y-e)*step(0,6,e-y)*(.69f+.31f*step(.32f,.86f,t));
        float hut=step(25,34,fabsf(x-597.f))+step(465,443,y);
        p+=luminousSky(x,y,t)*(.72f*mask*sat(hut));
      }else{
        float volume=step(25,131,y-e)*step(850,512,y);
        p+=C{3,19,17}*volume*corona;
      }
      if(fabsf(y-e)<46){
        float d=y-e;
        float gust=fb((x-t*91)*.012f,d*.13f+t*.98f);
        float shade=step(-.25f,.57f,gust)*bell((d+3.2f)/17.f);
        p+=C{105,130,146}*(.18f*shade*corona);
      }
    }
  }
  // Wood smoke curls downwind and disperses; light fluctuates very gently.
  float flicker=.34f+.17f*sinf(sec*5)+.089f*sinf(sec*12.6f);
  glow(584,482,18,10,{255,143,44},.31f*flicker);
  glow(586,486,41,6,{255,137,42},.17f*flicker);
  float chimneyY=arc(597)-29.3f;
  rect(567,327,709,chimneyY+2,[&](C &p,float x,float y){
    float h=chimneyY-y;
    float phase=h*.131f-4.2f*t;
    float left=597+h*.68f*step(2,77,h)+.073f*h*sinf(phase);
    float local=x-left+13*fb(x*.04f,h*.042f-t*1.61f)*step(4,49,h);
    float vol=bell(local/(1.87f+.23f*h))*(.55f+.39f*noise(h*.13f-t*3.01f,x*.19f));
    p+=C{113,149,150}*(.54f*vol*step(-1,2,h)*step(109,9,h));
  });
  // The same low amber light as the wet rim grazes the first snowdrift.
  float gold=step(.62f,0,t);
  if(gold>0)glow(subject,arc(subject)+.9f,162,14,{249,150,76},.18f*gold);
  skier();
  // Slowly falling flakes at multiple distances, displaced by a common wind field.
  Rng rand={673};
  for(int i=0;i<1278;i++){
    float z=rand.r();
    float near=sq(sq(z));
    float speed=28+111*near;
    float angle=rand.r()*tau;
    float y=frac(rand.r()+t*(speed+rand.r()*22)/940)*940-20;
    float x=frac(rand.r()+t*(13+64*near)/1660)*1660-30;
    x+=sinf(angle+1.7f*t)*(2+11*near)+9*fb(.007f*x-.22f*t,y*.0061f+.33f*t);
    float b=rand.r();
    float size=.35f+z*.44f+1.39f*near*near;
    float opacity=(.86f-.63f*near)*(.14f+.69f*b)*(.62f+.37f*sinf(angle+2.61f*t));
    float mask=step(.02f,.64f,opacity)*step(70,406,y);
    if(mask<.005f)continue;
    glow(x,y,size,size*1.11f,{187,211,236},mask*.62f);
  }
}
