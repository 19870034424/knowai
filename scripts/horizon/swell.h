// Dispersive deep-water waves. A periodic height field and its two analytic
// derivatives are generated for each frequency band, before projecting the crests.
struct Layer{
  static const int N=256;
  C map[N*N];
  float scale;
  inline C eval(float x,float z){
    x*=scale;z*=scale;
    int i=(int)floorf(x),j=(int)floorf(z);
    C *a=map+((j&255)<<8),*b=map+(((j+1)&255)<<8);
    return mix(mix(a[i&255],a[(i+1)&255],x-i),mix(b[i&255],b[(i+1)&255],x-i),z-j);
  }
  void synth(int seed,float span,float slope,float time){
    scale=N/span;
    Rng rand={(unsigned)seed};float sn[N],cs[N];
    for(int i=0;i<N;i++)sn[i]=sinf(i*tau/N),cs[i]=cosf(i*tau/N);
    __builtin_memset(map,0,sizeof(map));
    int modes=39;
    for(int m=0;m<modes;m++){
      float heading=-.02f+rand.s()*1.14f;
      if(m%5==0)heading-=1.6f;
      int k=(int)(5+18*sq(rand.r()));
      int dx=(int)floorf(k*sinf(heading)+.5f),dz=(int)floorf(k*cosf(heading)+.5f);
      float fx=dx*tau/span,fz=dz*tau/span,w=sqrtf(fx*fx+fz*fz);
      float phase=rand.r()*tau+time*sqrtf(9.81f*w);
      float amp=slope*sqrtf(2.f/modes)/w;
      float si=amp*sinf(phase),co=amp*cosf(phase);
      for(int j=0;j<N;j++){
        int pos=j*N;
        for(int i=0,p=j*dz;i<N;i++,p+=dx){
          float s=sn[p&255],c=cs[p&255];
          float h=si*c+co*s,dh=co*c-si*s;
          map[pos+i]+=C{dh*fx,dh*fz,h};
        }
      }
    }
  }
};
static Layer swells[4];
inline float trackingPan(){
  // The lens starts following the boat. The scene moves through the same
  // angle no longer covered by the bow. This preserves water-relative speed.
  return (trainRate*sec-travel(2,sec))*scaleGate()/1170.f;
}
inline float swellEnvelope(){return step(0,.56f,sec)*step(span(2),span(2)-.53f,sec);}
inline float pitch(){
  return grade(subject-35.7f)+swellEnvelope()*(.039f*sinf(3.04f*sec+.78f)+.016f*cosf(5.61f*sec-.93f));
}
inline float sailX(){return subject-35.7f-14.1f*pitch();}
inline float sailY(){
  float bob=1.56f*sinf(3.23f*sec-.4f)+.56f*sinf(5.47f*sec+1.21f);
  return arc(sailX())+2.42f+swellEnvelope()*bob;
}
inline C seaLight(float vx,float vy,float sx,float sz,float ht,float d,float x){
  float a=(vx*sx+vy+sz)/(1+sx*sx+sz*sz);
  float rx=vx-2*a*sx,ry=2*a-vy,rz=1-2*a*sz;
  float diff=(rx/max(.36f,rz)-(subject-800)/1170.f)*.9f;
  float side=sq(diff);
  float band=soft(diff*2.1f);
  float broad=soft(diff*6);
  float lip=step(-.164f,.177f,ht);
  float fresnel=sq(sat(1-a*.93f));
  float skyY=max(.0f,ry);
  float sky=soft((skyY-.010f)*6.5f)*step(-.15f,.05f,ry);
  float skyHot=soft((skyY+.02f)*3.19f)*band;
  float horizon=soft((ry-.015f)*13)*step(-.1f,.03f,ry);
  C color={5,14,29};
  color+=C{9,17,30}*(.26f+.54f*lip+.36f*fresnel);
  color+=C{24,31,42}*(fresnel*soft((skyY-.14f)*3.7f)*step(-.22f,.0f,ry));
  color+=(C{60,31,15}*band+C{26,17,10})*(sky*.56f+horizon*.42f);
  color+=C{103,46,8}*skyHot*(.28f+.46f*broad);
  color*=.47f+.49f*lip+.15f*fresnel;
  color+=C{0,13,17}*step(.085f,.26f,ht);
  // Solar reflection broadens with unresolved roughness in the far field.
  float spread=step(280,17,d);
  float radius=.034f+.025f*spread;
  float sun=1.f/(1.f+(side+sq((ry-.025f)*.55f))/sq(radius));
  float glitter=step(-.085f,.006f,ry)*step(-.13f,.12f,ht)*(.52f+.65f*fresnel);
  float reflect=sun*sun*(.33f+sun*1.4f)*glitter;
  color+=C{492,179,60}*reflect;
  color+=C{110,51,16}*(sun*step(-.08f,.28f,ry)*.49f);
  color+=C{82,34,8}*(soft(diff*13.8f)*soft(ry*4.6f)*(.38f+.55f*spread));
  float atm=.68f*step(156,4,d);
  color=mix(color,C{87,94,118}+C{145,66,18}*band,atm*.32f);
  return color;
}
void waves(){
  float t=sec*.48f;
  swells[0].synth(433,34,.113f,t);
  swells[1].synth(8999,10.8f,.078f,t);
  swells[2].synth(1719,2.1f,.057f,t);
  swells[3].synth(151, .46f,.038f,t);
  const float fl=1170,eye=9.72f;
  const float px=1.f/fl;
  float bx=sailX(),by=sailY(),pan=trackingPan();
  for(int i=0;i<W;i++){
    float x=(i+.5f)*inv,e=arc(x),vx=(x-800)*px;
    float maxd=900-e;
    int last=H;
    C color=black;
    float prev=H+40;
    for(float d=maxd*1.112f+10;d>4;d-=inv*.76f){
      float vy=(d+14+.8f*(e-477))*px,depth=eye/vy,tx=(vx+.76f*pan)*depth+pan*22.8f;
      C wave=swells[0].eval(tx,depth);
      float sx=tx+.18f*wave.r,sz=depth+.22f*wave.g;
      wave+=swells[1].eval(sx,sz)*step(10,93,d);
      C fine=swells[2].eval(sx+.06f*wave.r,sz+.064f*wave.g);
      wave+=fine*step(35,163,d);
      if(d>112)wave+=swells[3].eval(sx,sz)*(.68f*step(112,324,d));
      float height=wave.b;
      float yf=(e+d-height/eye*(d+14+.8f*(e-477)))*mul;
      if(yf>prev)continue;
      int target=max(0,(int)ceilf(yf-.5f));
      float slope=1/(1-.74f*wave.b);
      C tint=seaLight(vx,vy,wave.r*slope,wave.g*slope,height,d,x);
      for(int j=target;j<last;j++){
        float y=(j+.5f)*inv;
        C &pixel=frame[j*W+i];
        C local=mix(tint,color,sat(((j+.5f)-yf)/max(.0001f,prev-yf)));
        float dist=y-e;
        float wash=step(5,81,dist);
        float reflection=step(by-9,by+7,y)*step(by+119,by+5,y);
        if(reflection>0&&fabsf(x-bx)<77){
          float center=bx+wave.r*137+21*wave.g;
          float boat=bell((x-center)/19);
          local=mix(local,C{186,101,47},.66f*reflection*boat);
          local=mix(local,C{32,19,22},.71f*reflection*boat*step(17,1,y-by));
        }
        pixel=mix(pixel,local,wash);
      }
      last=min(last,target);
      prev=yf;color=tint;
    }
  }
}
