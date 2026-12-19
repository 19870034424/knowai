#include "flock.h"
inline float wind(float x,float d,float t){
 float advect=x-259*t+d*.71f+26*noise(x*.005f-t*.82f,d*.018f+.23f*t);
 float n=fb(advect*.0041f,d*.027f+.78f*t+1);
 return .7f*n+.17f*sinf(advect*.022f+d*.123f)+.16f*noise(advect*.017f-t*.42f,d*.092f+.81f*t);
}
void grassShade(int start,int end){
  for(int y=start;y<end;y++)for(int i=0;i<W;i++){
    float x=(i+.5f)*inv,d=(y+.5f)*inv-arc(x);
    if(d<-30)continue;
    C &p=frame[y*W+i];
    if(d>1){
      float w=wind(x,d,sec);
      float bright=step(-.12f,.65f,w);
      float sun=(1-.75f*x/1600)*step(510,125,d);
      p*=.84f+.31f*w;
      p+=C{38,34,8}*(bright*sun);
    }else p+=C{32,24,6}*(step(-30,1,d)*step(800,0,x)*(.55f+.35f*sinf(x*.012f-sec*2)));
  }
}
// Arc segments rasterized as thin alpha-covered blades with variable width.
inline void blade(Vec a,Vec b,float start,float finish,C c,float alpha){
  float delta=a.y-b.y;
  if(delta<.77f*inv){line(a,b,start,finish,c,alpha);return;}
  float slope=(b.x-a.x)/delta;
  int end=min(H-1,(int)floorf(a.y*mul)),begin=max(0,(int)floorf(b.y*mul)+1);
  float footprint=sqrtf(1+slope*slope);
  for(int j=begin;j<=end;j++){
    float dy=a.y-j*inv,where=dy/delta;
    float center=mul*(a.x+dy*slope),r=limit(.1f,2.12f,mix(start,finish,where)*mul*footprint);
    int i0=max(0,int(center-r-1)),i1=min(W-1,int(center+r+1));
    for(int i=i0;i<=i1;i++){
      float weight=sat(min(2*r,r+.5f-fabsf(center-i-.5f)));
      C &pixel=frame[j*W+i];pixel=mix(pixel,c,weight*alpha);
    }
  }
}
void meadow(){
  grassShade(0,H);
  Rng rng={78234};
  // Several depth planes of patchy grasses. Animated projected lean varies with the square of stem height.
  for(int row=0;row<520;row++){
    int density=(int)(58+185*expn(row*.0101f));
    for(int i=0;i<density;i++){
      float d=row+rng.s()*2.1f+3;
      float x=rng.r()*1830-170;
      float ground=arc(x)+d,age=rng.r();
      float size=.85f+.52f*rng.s(),length=min(125.f,(2.4f+.17f*d+.00015f*d*d)*size);
      float w=wind(x,d,sec);
      float flurry=.08f*sinf(7.77f*sec-.15f*x+.11f*d)+.076f*noise(.12f*x-2.16f*sec,.19f*d);
      float bend=limit(-.65f,1.42f,.48f+.77f*w+flurry+rng.s()*.28f);
      float tilt=sinf(bend*.8f);
      float dx=tilt*length,dy=sqrtf(max(0.f,1-.81f*sq(tilt)))*length;
      float root=.11f+.37f*min(1.f,d/205);
      float sun=.2f+.86f*step(1670,40,x);
      float brightness=step(-.23f,.6f,w+flurry);
      Vec a={x,ground},b={x+dx*.16f,ground-dy*.44f},c={x+dx*.51f,ground-dy*.83f},tip={x+dx,ground-dy};
      C avg=still(c.x,c.y);
      float fieldLight=step(7,108,avg.lum());
      float flash=step(.79f,1.1f,rng.r()+.47f*w)*sun;
      C plant=C{14,26,7}*(.67f+.49f*rng.r())+C{76,69,21}*((.18f+.81f*fieldLight+.35f*brightness)*sun*(.62f+.53f*rng.r()));
      C lit=plant+C{181,122,39}*(flash*(.39f+fieldLight*.69f));
      if(d<7)lit+=C{236,154,75}*sun;
      blade(a,b,root,root*.85f,plant*.72f,.56f);
      blade(b,c,root*.89f,root*.58f,mix(plant,lit,.69f),.72f);
      blade(c,tip,root*.59f,.07f,lit,.85f);
      if(age<.075f&&d>20){
        Vec q=tip+(c-tip)*.33f;
        blade(q,tip,root*1.61f,root*.72f,lit+C{97,67,20}*(sun*(.5f+brightness)),.81f);
      }
    }
  }
  // Dust and pollen where the sunlight is low.
  for(int i=0;i<188;i++){
    float t=sec*(.4f+.82f*rng.r());
    float x=rng.r()*1650-304+t*115,y=arc(x)+11-82*sq(rng.r())+15*sinf(t*2+rng.r()*tau);
    float power=sq(rng.r())*(.38f+.5f*step(1300,0,x));
    float r=.48f+.94f*rng.r();
    glow(x,y,r,r,{255,210,112},power*.38f);
  }
  // Raking light along the wet tips leads from sunset to the tea window.
  float evening=step(.35f,1,progress);
  glow(subject,arc(subject),192,39,{233,129,39},.136f*evening);
  flying(sec);
}
