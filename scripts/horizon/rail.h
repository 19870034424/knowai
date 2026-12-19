#include "viaduct.h"
const float car=210.f,lengthTrain=4*car;
inline float trainTop(float p){
  float d=min(p,lengthTrain-p);
  return (10.8f+1.3f*step(0,5,d)+4.44f*step(1,32,d)+16.54f*step(22,70,d)+.72f*step(69,95,d))
      -6.f*step(3.7f,-.6f,d)-.65f*step(3,0,fabsf(p-car*floorf(p/car+.5f)));
}
C carriage(C background,float x,float z,float p){
  float d=min(p,lengthTrain-p);
  if(d<-.22f||z<=-.46f)return background;
  float height=trainTop(p);
  int id=(int)floorf(p/car);float u=p-car*id;
  // Keep the body rigid across a pair of sprung bogies. The contact
  // patches underneath follow the actual rail; the cabin follows the chord.
  float chord=(u-26)*(car-u-26)*.00015f;
  z+=chord*step(1.2f,6.2f,z)*step(7,51,d);
  float roof=height-z;
  float seam=min(u,car-u);
  float sunset=step(1460,270,x);
  C dark={11,14,22},wheel={8,9,13},metal=C{83,89,110}+C{46,25,7}*sunset;
  C paint=metal+ C{82,47,15}*(soft((x-355)/132));
  // Bogies and couplers move on the running surface. Gap beneath the nose.
  if(z<5.4f){
    C lower=background;
    if(d<8+.8f*sq(z-6.4f))return mix(background,wheel,sat((d-13)*.26f)*step(0,2,z));
    if(seam<=6.43f&&d>22&&z>2.15f)lower=C{19,15,16};
    if(z>1.92f&&seam>6.43f)lower=C{18,19,24}+C{11,13,17}*step(2,5,z);
    float discs=fabsf(fabsf(seam-26)-8.54f);
    if(seam>12&&seam<41)lower=wheel;
    if(sq(discs)+sq(z-3.2f)<8.f)lower=C{39,37,40};
    if(z<.64f)lower=C{32,27,25};
    return lower;
  }
  if(roof<-1.1f){
    if(seam>27&&seam<65&&d>100&&roof>-2.74f+1.4f*step(4,0,min(seam-27,65-seam)))
      return C{22,25,33};
    return background;
  }
  // Swept windshield and tapering enamel shell.
  C surface=paint*(.42f+.26f*step(6,14,z)+.18f*step(25,31,z));
  float chin=step(17,4,z);
  surface*=1-.56f*chin;
  float stripe=13.41f-2.5f*step(66,13,d);
  surface=mix(surface,C{26,33,54},step(.94f,.31f,fabsf(z-stripe)));
  surface+=C{159,63,20}*step(.87f,.1f,fabsf(z-stripe+1.46f));
  surface+=C{31,26,21}*step(.78f,.1f,fabsf(z-7));
  surface+=C{79,52,27}*(bell((z-14.62f)*1.12f)*(.15f+sunset*.54f)*step(41,77,d));
  if(d>23&&d<74&&z>17&&roof>1.36f&&d<65+.56f*(z-17)){
    surface=dark+C{75,58,33}*(sunset*bell((d-43)*.18f));
    if(d>64&&d<66.33f)surface=paint*.53f;
  }
  // A continuous dark window band, intermittently lit by passengers and shades.
  float band=step(5.48f,4.64f,fabsf(z-21.04f))*step(68,72,d);
  if(band>.001f){
    C glass=C{16,20,30}+C{69,43,23}*bell((x-370)/108);
    float cabin=min(u,car-u);
    float w=(u-8.6f)/12.1f;
    int iw=(int)floorf(w);
    float offset=(frac(w)-.5f)*12.1f;
    int seed=id*91+iw;
    float occupancy=rnd(seed+14);
    bool vestibule=cabin<14;
    float border=vestibule?fabsf(cabin-8)-1.9f:fabsf(offset)-4.42f;
    float top=z-(vestibule?20.45f:21.05f);
    float mask=step(.44f,-.39f,max(fabsf(top)-3.27f,border)+.64f*step(-1,0,border)*step(2,3.26f,fabsf(top)));
    if(d<76)mask*=step(72,77,d);
    float shade=.34f+.67f*step(.13f,.57f,occupancy);
    if(rnd(seed+71)>.62f&&top>1.2f)shade*=.49f;
    float bottom=step(-3.6f,-.6f,top);
    C inside=mix(C{205,90,26},C{293,199,113},bottom)*shade;
    inside+=C{65,58,36}*bell((top-2.03f)*1.58f);
    if(!vestibule){
      float head=sq(offset-3.7f*(rnd(seed+445)-.5f))+sq(top+.83f);
      inside*=1-.69f*step(2.68f,.7f,head)*step(.1f,.34f,rnd(seed+52));
      inside*=1-.51f*step(-.31f,-2.28f,top)*step(3.7f,.6f,fabsf(offset));
    }
    glass=mix(glass,inside,mask);
    surface=mix(surface,glass,band);
  }
  if(seam<14&&d>74){
    float doorline=min(fabsf(seam-2.52f),fabsf(seam-13.62f));
    surface*=1-.48f*step(.86f,0,doorline)*step(29,27,z);
  }
  if(seam<1.8f&&d>15)surface=dark;
  if(d>92&&seam>5.4f&&seam<12.41f&&z>26.7f&&z<28.1f)surface=mix(surface,C{235,114,19},.77f);
  if(roof<3.7f){
    surface=mix(surface,dark,step(3.6f,1.29f,roof)*.72f);
    surface+=C{182,92,39}*(bell((roof-.56f)*1.61f)*(.42f+sunset*.59f));
  }
  if(d<68&&roof>0)surface+=C{159,100,50}*bell((roof-.7f)*1.38f);
  float lensD=sq((d-9)/5.2f)+sq((roof-2.31f)/1.44f);
  if(lensD<1.51f)surface=mix(surface,p<100?C{355,293,186}:C{246,18,4},step(1.5f,.68f,lensD));
  return mix(background,surface,sat(roof+.62f)*sat(d+.51f));
}
void rail(){
  bridgePass();
  float nose=subject+9,tail=nose-lengthTrain;
  float shutter=.50f*trainRate*scaleGate()/fps;
  for(int i=0;i<W;i++){
    float x=(i+.5f)*inv,edge=arc(x);

    float behind=nose-x,ahead=x-tail;
    float reflection=step(-68,21,behind)*step(-72,54,ahead);
    for(int j=(int)((edge-45.f)*mul);j<(int)((edge+30)*mul);j++){
      C &pixel=frame[j*W+i];
      float y=(j+.5f)*inv,d=edge-y;
      C bg=pixel;
      if(fabsf(d)<2.1f)alpha(bg,{31,22,23},.76f*step(2.1f,.31f,fabsf(d)));
      if(d<0){
        bg+=C{23,10,3}*(reflection*bell(d/14.5f)*(.63f+.31f*cosf(behind*tau/37)));
        bg+=C{132,86,39}*(bell((behind+41)/52)*bell(d/4.1f));
      }
      if(behind>-5&&ahead>-5&&d>-.62f&&d<37.5f){
        C sum=black;
        for(int j=0;j<6;j++)for(int k=0;k<3;k++)sum+=carriage(bg,x,d+(k-1)*inv*.38f,behind+(j-2.5f)*shutter*.184f);
        bg=sum*(1.f/18);
      }
      bg+=C{22,12,5}*(reflection*bell((d-21)/6.45f)*step(43,105,min(behind,ahead)));
      pixel=bg;
    }
  }
  catchlight(subject,arc(subject)-11.9f,.99f,.96f);
  glow(nose-5,arc(nose-5)-10.7f,23,2.4f,{232,177,118},.45f-.26f*joinLight());
  glow(nose+9,arc(nose+9)-10,37,12,{254,174,74},.19f-.09f*joinLight());
  glow(tail+8,arc(tail+8)-9,12,5,{255,38,9},.69f);
  glow(nose-70,arc(nose-70)-32.5f,23,2,{255,136,66},.27f);
  // Warm illumination in the mist behind the bridge.
  glow(330+59*sec,643,328,96,{201,87,40},.062f+.033f*sinf(1.43f*sec));
}
