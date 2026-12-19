// One turn. Load the outside leg, change edges, compress into the snow
// and release. All distances are in the local slope coordinate system.
inline float carveForce(float t){
  return .08f+.83f*bell((t-1.382f)/.351f)+.25f*bell((t-.18f)/.263f)+.23f*bell((t-2.42f)/.255f);
}
inline float riseSki(float t){
  return .93f*step(.043f,.724f,t)-1.23f*step(.705f,1.37f,t)
     +.68f*step(1.392f,2.086f,t)-.38f*step(2.10f,2.59f,t);
}
inline float skiSize(){return portrait?1.59f:1.34f;}
inline float touchSnow(float t){return step(.54f,0.f,t);}
inline float skiBase(float t){
  return position(5,t)-skiSize()*(12.46f-.97f*riseSki(t)+.69f*carveForce(t)-3.4f*touchSnow(t));
}
inline float trackDepth(float t){return 1.22f+3.2f*bell((t-1.32f)/.475f);}
inline void snowSpray(){
  // Evaluate each grain at its time of birth. A turn therefore leaves a
  // trail, instead of dragging a fixed tuft of powder along with the rider.
  Rng rng={85161};
  float s=skiSize();
  for(int n=0;n<986;n++){
    float age=frac(rng.r()+sec/.77f)*.77f,born=sec-age;
    float impulse=carveForce(born);
    float speed=(13.4f+40.7f*impulse)*(.19f+.86f*rng.r());
    float rad=.26f+1.04f*sq(rng.r());
    float az=rng.r();
    float ttl=speed/79.f;
    float inertia=(.06f+.33f*rng.r())*beadRate*scaleGate();
    float x=skiBase(born)-(6.2f+8.15f*rng.r())*s+age*(inertia-(19.33f+52*rng.r())*s);
    float altitude=age*(speed-79*age)*s;
    float y=arc(x)+trackDepth(born)-altitude+age*(az-.38f)*16.1f;
    float power=.22f+1.06f*rng.r();
    if(age>ttl)continue;
    float mask=step(0,.025f,age)*step(ttl,.49f*ttl,age)*(.18f+.41f*impulse)*power;
    if(rad<.74f)line({x,y},{x-.236f,y+.003f*s*(158*age-speed)},rad,rad*.7f,{193,222,242},mask);
    else glow(x,y,1.55f*rad,rad,{147,185,208},mask*.37f);
  }
}
void skier(){
  float t=sec,s=skiSize(),x=skiBase(t);
  float slope=grade(x),y=arc(x)+trackDepth(t);
  float push=carveForce(t),rise=riseSki(t);
  float edge=step(.57f,1.09f,t)-.44f*step(1.66f,2.22f,t);
  float chatter=.33f*sinf(11.47f*t)+.094f*sinf(19.7f*t);
  float entry=touchSnow(t);
  float tuck=push*.65f-3.53f*rise+chatter+1.72f*entry;
  float stagger=6.7f-10.4f*edge;
  auto p=[&](float a,float b){return Vec{x+s*a,y+s*(b+a*slope)};};
  C shell={14,24,35},trouser={21,30,43},far={13,22,32},mitt={12,18,25};
  C boot={22,28,34},pad={74,64,57},rust={156,45,12},warm={242,88,13},trim={253,160,63};
  auto stroke=[&](Vec a,Vec b,float u,float v,C col,float opacity=1.f){
    line(a,b,s*u,s*v,col,opacity);
  };
  // Two fine, stationary grooves. The compressed snow fades under drifting dust.
  for(int k=0;k<2;k++)for(int i=1;i<31;i++){
    float a=t-.051f*(i-1),b=a-.051f;
    float xa=skiBase(a)-s*10.2f,xb=skiBase(b)-s*10.2f;
    float ya=arc(xa)+trackDepth(a)+k*1.7f,yb=arc(xb)+trackDepth(b)+k*1.7f;
    float weight=step(31,4,i)*(.41f+.41f*carveForce(a));
    line({xa,ya},{xb,yb},.54f,.46f,{14,49,62},weight);
    line({xa,ya+.87f},{xb,yb+.87f},.48f,.42f,{206,232,240},.73f*weight);
  }
  Vec hip=p(-4.73f+.87f*rise,-13.85f+tuck);
  Vec shoulder=p(3.64f-1.31f*rise+1.1f*push+1.13f*entry,-21.59f+tuck-3.14f*rise+.932f*push+1.58f*entry);
  Vec head=shoulder+Vec{3.36f-.3f*rise,-3.66f+.52f*push}*s;
  Vec glove={subject,arc(subject)-11.9f+9.15f*entry+s*(-7.15f*rise+.42f*push+.44f*chatter)*sq(sinf(progress*pi))};
  Vec other=p(15.2f+1.03f*rise-2.9f*push,-16.6f-4.46f*rise+1.31f*push);
  auto leg=[&](bool nearby){
    float ox=nearby?0:-stagger;
    float offset=nearby?.55f:-1.35f;
    Vec binding=p(ox,offset-1);
    Vec ankle=p(ox-.72f,offset-2.62f);
    Vec shank=ankle-hip;
    float len=shank.len(),bend=sqrtf(max(.01f,sq(8.84f*s)-.25f*sq(len)));
    Vec knee=hip+shank*.487f-shank.perp()*(bend/len);
    C c=nearby?trouser:far;
    // Forged edge, camber, binding and raised nose.
    Vec tail=p(ox-18.4f,offset-.64f),mid=p(ox-7.f,offset);
    Vec front=p(ox+18.2f-2.8f*push,offset-.12f);
    Vec tip=p(ox+22.1f-3.15f*push,offset-1.38f);
    stroke(tail,mid,.37f,.68f,shell);
    stroke(mid,front,.66f,.61f,shell);
    stroke(front,tip,.61f,.22f,shell);
    stroke(front+Vec{0,-.42f},tip+Vec{0,-.46f},.26f,.16f,trim,.81f);
    stroke(binding+Vec{-3.46f,0},binding+Vec{4.1f,0},1.06f,.76f,boot);
    stroke(hip,knee,2.96f,2.09f,c);
    stroke(knee,ankle,2.13f,1.61f,c);
    stroke(knee+Vec{-.1f,-.21f},knee+(ankle-knee)*.33f,1.86f,1.92f,nearby?C{43,53,64}:far);
    stroke(ankle,ankle+(knee-ankle)*.44f,1.83f,2.01f,nearby?pad:boot);
    stroke(ankle,p(ox+2.71f,offset-1.55f),1.52f,1.24f,boot);
    if(nearby){
      stroke(knee+Vec{1.f,0},ankle+Vec{1.18f,0},.45f,.27f,pad);
      stroke(hip+Vec{-.2f,1.65f},knee+Vec{-.1f,1.62f},.28f,.38f,{83,74,64},.62f);
    }
  };
  auto arm=[&](Vec hand,bool near){
    Vec a=hand-shoulder;
    float len=a.len();
    float flex=sqrtf(max(.11f,sq(8.17f*s)-.25f*sq(len)));
    Vec elbow=shoulder+a*.5f+a.perp()*(flex/len);
    stroke(shoulder,elbow,2.14f,1.51f,near?rust:far);
    stroke(shoulder+(elbow-shoulder)*.18f,elbow,1.75f,1.40f,near?C{201,68,20}:rust);
    stroke(elbow,hand,1.62f,1.12f,near?warm:rust);
    stroke(elbow+Vec{.1f,-1.26f},hand+Vec{.1f,-.63f},.43f,.27f,near?trim:warm,.73f);
    stroke(hand+(elbow-hand)*.22f,hand,1.27f,1.13f,near?shell:far);
    oval(hand.x,hand.y,1.4f*s,1.51f*s,mitt);
    // Pole baskets trail the hands with a small lag and clear the skis.
    float kick=near?1.53f:3.18f;
    float angle=kick*.57f+1.6f*rise+1.77f*push+.57f*sinf(5.4f*t+kick);
    float reach=near?30.75f:31.92f;
    Vec basket=p((hand.x-x)/s-reach+.83f*angle,-2.03f-kick-angle);
    Vec shaft=basket-hand;
    stroke(hand,basket,.54f,.29f,near?mitt:pad,.95f);
    Vec cross=shaft.perp()*(1.52f*s/shaft.len());
    stroke(basket-cross,basket+cross,.36f,.35f,shell);
    stroke(basket,basket+shaft*.079f,.32f,.17f,pad);
  };
  oval(x+3,y+.85f,26*s,1.56f,{33,50,65},.47f,slope,1.55f);
  snowSpray();
  leg(false);arm(other,false);
  leg(true);
  Vec waist=hip+(shoulder-hip)*.38f;
  stroke(hip,shoulder,3.81f,3.63f,rust);
  stroke(hip+Vec{-1.53f,.68f}*s,waist+Vec{-1.43f,.32f}*s,2.96f,3.12f,far);
  quad(hip+Vec{-.43f,-1.2f}*s,waist,shoulder+Vec{3.26f,1.26f}*s,
       hip+Vec{3.27f,2.24f}*s,warm);
  stroke(hip+Vec{.64f,3.1f}*s,hip+Vec{3.26f,2.36f}*s,.64f,.41f,rust);
  stroke(hip+Vec{.78f,-.8f},shoulder+Vec{.31f,-.55f},3.07f,3.18f,warm);
  stroke(hip+Vec{-2.1f,-3.72f},shoulder+Vec{-3.69f,-2.58f},2.44f,2.84f,shell);
  stroke(hip+Vec{-3.21f,-4.41f},shoulder+Vec{-4.36f,-4.03f},.55f,.39f,pad);
  stroke(shoulder,head,2.4f,1.76f,shell);
  stroke(shoulder+Vec{-.28f,-2.24f}*s,head+Vec{-.82f,1.85f}*s,1.73f,1.17f,{158,53,14});
  oval(head.x,head.y,3.23f*s,3.42f*s,mitt);
  oval(head.x-.49f*s,head.y-1.13f*s,3.14f*s,2.34f*s,{34,45,56});
  stroke(head+Vec{.71f,-.91f}*s,head+Vec{2.8f,.08f}*s,.88f,.73f,trim);
  stroke(head+Vec{1.4f,1.5f}*s,head+Vec{2.7f,1.03f}*s,.58f,.51f,{169,86,38});
  stroke(head+Vec{-1.7f,-3.22f}*s,head+Vec{1.16f,-2.96f}*s,.38f,.24f,{154,194,190});
  arm(glove,true);
  catchlight(glove.x,glove.y,.51f+.077f*cosf(t*5.2f),.78f);
  glow(glove.x+10,glove.y+15-10*entry,25,5,{255,132,69},.36f);
  if(entry>.02f)glow(glove.x+1,arc(subject)+.7f,13,2.02f,{241,155,76},.31f*entry);
}
