// Inverse-project each ray onto a rotating globe. High clouds are sampled on a second shell.
const float R=3281.82f;
inline C earth(float x,float y,float boundary,float a,float b,float cs1,float sn1,float cs2,float sn2){
  float d=y-boundary;
  float gx=x-800,gy=y-R-477,gz=sqrtf(max(0.f,R*R-gx*gx-gy*gy));
  // Orbital glide along the limb, and axial rotation.
  float tx=gx*cs1-gy*sn1,ty=gx*sn1+gy*cs1;
  float projected=ty*cs2-gz*sn2;
  float tangent=projected+sqrtf(max(0.f,R*R-tx*tx));
  // Reverse the lighting pass, never the geography. The final gate mirrors
  // the sky to meet the skier on the east, so undo that here for the terrain.
  float tu=800-tx*.945f;
  float tv=texEdge(tu)+max(tangent,.32f*d)*1.028f;
  C land=tex(tu*1.044375f,tv);
  float nightSide=step(232,699,gx)*step(151,4,d);
  land=mix(land,C{.11f,.29f,.52f}*land.lum()+C{5,18,32},.87f*nightSide);
  float dawn=step(-.061f,.068f,(-.58f*gx-.955f*gz)/R+.036f+.162f*progress);
  float noon=step(-.05f,.071f,(-.61f*gx-.95f*gz)/R+.011f+.123f*progress);
  float night=step(23,144,land.r)*step(1,63,land.r-land.b);
  land*=1-.43f*night*noon;
  C blue={9,39,74};
  land=mix(land,blue+land*.77f,noon*.69f);
  land+=C{128,42,3}*(dawn*(1-.68f*noon)*step(229,53,d));
  float cx=tx*.0073f+.067f*sec,cz=gz*.00682f+2.8f+sn2*18.f;
  float warp=fb(cx,cz);
  float cumulus=fb(2.83f*cx-1.31f*warp,2.27f*cz+.86f*warp);
  float cirrus=fb(cx*5-2.23f*cumulus,cz*6.2f+2.76f*warp);
  float cloud=step(.071f,.49f,warp*.64f+cumulus*.6f+.24f*cirrus);
  float shade=step(.064f,.49f,warp*.63f+cumulus*.49f+.3f*cirrus);
  land*=1-.18f*shade;
  C ice=mix(C{82,104,139},C{226,222,210},noon*.56f+.44f*dawn);
  land=mix(land,ice,cloud*(.29f+.22f*dawn)*(.58f+.31f*cirrus+.22f*cumulus)*step(5,91,d));
  return land;
}
void orbit(){
  float t=progress;
  float sx=1600-subject,sy=arc(sx)-11.9f-14.3f*step(.11f,.84f,t);
  float a=.0154f-.029f*t,b=.0041f+.035f*t;
  float cs1=cosf(a),sn1=sinf(a),cs2=cosf(b),sn2=sinf(b);
  float intensity=step(-.01f,.46f,t)*step(1.02f,.64f,t);
  float entrance=step(.549f,0,sec);
  float drift=step(0,1.62f,sec);
  for(int i=0;i<W;i++){
    float x=(i+.5f)*inv,e=arc(x),dx=x-sx;
    float halo=bell(dx/341);
    for(int j=0;j<H;j++){
      float y=(j+.5f)*inv,d=y-e,dy=y-sy;
      C &p=frame[j*W+i];
      if(d>2){
        C ground=earth(x,y,e,a,b,cs1,sn1,cs2,sn2);
        p=mix(p,ground,step(2,17,d));
      }
      if(d<-5&&d>-254){
        float glow=step(-254,-195,d);
        p+=C{18,58,114}*(soft((d+7)/18)*(.24f+.57f*halo)*glow);
      }
      if(entrance>0){
        p*=1-.44f*entrance*step(116,5,fabsf(d));
        p+=C{8,34,37}*(entrance*step(0,-48,d)*step(-300,-98,d));
      }
      float radiance=.007f+intensity*.74f;
      float beam=soft(dx/409)*soft(d/42);
      float dusk=soft(dx/98)*soft(d/33);
      float atm=1/(1+sq(dx/153)+sq(dy/73));
      p+=C{157,53,4}*((.69f*beam+.51f*dusk)*radiance);
      p+=C{211,93,18}*(atm*radiance*.83f);
      float day=step(13,-1,d);
      p+=C{189,71,12}*(day*soft(dx/57)*soft(dy/70)*radiance);
      float sun=sqrtf(dx*dx+dy*dy);
      float limb=step(3.24f,-.6f,d);
      float radius=1.73f+11.55f*step(.018f,.46f,t);
      float corona=limb*soft(sun/(radius+4));
      p+=C{286,204,92}*(corona*radiance);
      p+=C{494,415,293}*(step(radius+.76f,radius-.87f,sun)*limb);
      float burst=soft(dx/146)*soft((dy+dx*.017f)/2.24f);
      p+=C{165,128,77}*(burst*intensity*.42f);
      // A narrow band of light grazes the upper atmosphere as the sun clears it.
      float rim=soft((d+1.62f)/4.49f)*soft((dx+73)/290);
      p+=C{135,67,18}*(rim*drift*.57f);
      if(p.r>217&&sun>radius){
        float w=step(radius,radius+8,sun);
        float f=(p.r-217)/74;
        float m=(217+74*f/(1+f))/p.r;
        p*=mix(1.f,m,w*.86f);
      }
    }
  }
  catchlight(sx,sy,.91f*step(.44f,0.f,t),1);
  glow(sx,sy,21,8,{255,218,136},.56f*intensity);
  glow(sx,sy,43,4,{89,85,139},.61f*intensity);
}
