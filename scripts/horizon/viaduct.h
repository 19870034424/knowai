// Multi-plane viaduct. A camera on rails tracking the train releases it at
// the start of the shot. Re-project the rolling foreground and the distant
// valley separately. Window positions refer to the uncropped camera negative.
constexpr int passY=530,passH=357;
struct Arch { float left,right,top,foot; };
constexpr Arch portals[9]={
  {80,208,586,713},{257,382,569,742},{428,557,557,774},
  {602,733,549,807},{773,906,546,842},{950,1078,550,817},
  {1127,1254,558,789},{1304,1429,571,768},{1480,1603,588,729}
};
inline float aperture(Arch a,int id,float x,float y){
  float radius=(a.right-a.left)*.5f;
  float c=(a.left+a.right)*.5f;
  float dy=y-a.top-radius;
  float dx=x-c-(4-id)*min(4.5f,max(-3.f,-dy*.019f));
  float side=radius-sqrtf(sq(dx)+sq(min(0.f,dy)));
  return side;
}
void bridgePass(){
  float w=scaleGate();
  float camera=(trainRate*sec-travel(1,sec))*w+sec*8.8f;
  float centre=(.2f*(trainRate-walkRate)*w+span(1)*8.8f)*.5f;
  float pan=camera-centre;
  float zoom=1.f-(centre+6.f)/800.f;
  for(int i=0;i<W;i++){
    float x=(i+.5f)*inv,e=arc(x);
    float u=800+(x-800)*zoom+pan*zoom;
    float col=1.044375f*u,top=texEdge(u);
    float vscale=min(1.036f,(th-top-3)/(900-arc(u)))*zoom;
    // Each arch is a portal onto a distant plane. Reserve overscan inside
    // the stone mask, so no occluded scenery ever has to be stretched out.
    int id=min(8,max(0,int((col-57.f)/174)));
    Arch arch=portals[id];
    float centreX=(arch.left+arch.right)*.5f;
    float farX=centreX+(col-centreX-.55f*pan)*.768f;
    float skySlope=min(1.03f,(top-2)/arc(u))*zoom;
    float gleam=bell((x-subject+11)/117);
    for(int j=int((e-156.f)*mul);j<H;j++){
      float y=(j+.5f)*inv,d=y-e;
      C &p=frame[j*W+i];
      float row=top+d*(d>0?vscale:skySlope);
      C front=tex(col,row);
      if(d<0){
        float haze=step(-146,-17,d);
        p=mix(p,front,haze);
        p+=C{21,12,5}*(gleam*soft(d/24)*.38f);
        continue;
      }
      if(row>passY&&row<passY+passH-4){
        float opening=aperture(arch,id,col,row);
        float mask=step(-.1f,2.22f,opening)*step(arch.foot+4,arch.foot-21,row);
        if(mask>.0001f){
          float v=675.f+(row-675.f)*.782f;
          // The sunset is furthest away. Low banks of mist over the
          // nearer mountains respond to the valley wind, with depth falloff.
          float sky=step(686,644,v);
          float uFar=farX-sky*(2.9f*(sec-1.4f)+1.13f*noise(x*.032f,v*.126f-.56f*sec));
          C hill=tex(uFar,v);
          float depth=step(676,730,v)*step(836,757,v);
          if(depth>.001f){
            float fog=fb(.011f*(x-20*sec),.052f*(v-739)+.17f*sec);
            hill+=C{57,67,81}*(.26f*depth*step(-.42f,.53f,fog));
          }
          float light=soft((x-419-28*sec)/297)*bell((v-642)/40);
          hill+=C{15,7,1}*(light*(.54f+.46f*sky));
          float shadow=step(1.f,-1.04f,opening)*step(-5,-1.32f,opening);
          front=mix(front,hill,mask);
          front*=1-.25f*shadow;
        }
      }
      front+=C{179,88,23}*(.047f*gleam*bell((d-6)/13.7f));
      p=front;
    }
  }
}
