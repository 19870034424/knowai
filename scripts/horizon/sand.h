// Dune. Foot positions stay fixed on the ridge during the support phase.
// Solve knee position from the thigh and shin lengths, then animate lift and roll.
float startX,stride,stature;
inline float floorAt(float x){return arc(x)+1.6f;}
struct Leg {Vec foot,knee,tip;float swing;};
inline Leg legFor(Vec hip,float p,int k){
  float t=p-k*.5f,a=floorf(t),phase=t-a;
  float move=step(.562f,.996f,phase);
  float x=startX-stride*(a+.5f*k+.263f+move);
  float roll=step(.39f,.635f,phase)*step(.92f,.73f,phase);
  float flight=step(.562f,.71f,phase)*step(1.f,.765f,phase);
  Vec foot={x+.6f*roll,floorAt(x)-1.8f-2.42f*roll-3.28f*flight};
  Vec v=foot-hip;
  float len=v.len();
  Vec bend=v.perp()*(sqrtf(max(.001f,sq(11.46f*stature)-.25f*sq(len)))/len);
  return {foot,hip+v*.49f+bend,foot+Vec{-3.8f+roll*.7f,.68f-2.76f*grade(x)+2.6f*roll-.88f*step(.88f,.96f,phase)*step(1,.965f,phase)},cosf(tau*(phase-.006f))};
}
void sandLight(int row,int end){
  float t=sec;
  for(int i=0;i<W;i++){
    float x=(i+.5f)*inv,c=arc(x);
    float pool=.91f+.13f*sinf(x*.005f-.9f*t)+.12f*noise(x*.004f-.81f*t,0);
    float backlight=bell((x-238-t*56)/490);
    for(int j=max(row,(int)((c-195)*mul));j<end;j++){
      float y=(j+.5f)*inv,d=y-c;
      C &p=frame[j*W+i];
      float gust=soft(d/65);
      float air=0, sand=0;
      if(d>-98&&d<128){
        float drift=x-91*t;
        float turbulence=fb(drift*.013f,d*.046f-.7f*t);
        float curl=noise(drift*.007f+1,t*.4f)+.5f*noise(.041f*x-2*t,t*.8f);
        float depth=10.f+15*sq(.5f+.5f*curl)+6*turbulence;
        float h=d+depth*.37f+2*turbulence;
        float density=step(-.57f,.58f,turbulence+curl*.36f);
        float wake=fb(drift*.023f+2*t,(h+2*turbulence)*.29f+2*t);
        air=step(-95,-58,d)*step(14,-7,d)*bell(h/depth)*density*(.60f+.18f*wake);
        sand=step(-6,16,d)*step(129,20,d)*step(.03f,.71f,wake+turbulence*.55f)*(.6f+.4f*curl);
        p+=C{245,134,66}*((.27f*air+.157f*sand)*(1.15f-.44f*x/1600)*pool);
      }
      if(d>0){
        float gusts=noise(x*.0053f-t*1.15f,d*.022f-.31f*t);
        float sheet=step(-.08f,.94f,gusts+.22f*noise(x*.02f-t*4.f,d*.124f+.39f*t));
        float source=step(0,110,d);
        p*=1+(.034f*gusts+.044f*(pool-1))*source;
        p+=C{18,9,3}*(sheet*source*step(421,200,d));
      }
      p+=C{55,28,13}*(gust*backlight*(.1f+.15f*progress));
    }
  }
}
void sand(){
  parallel(sandLight);
  stature=portrait?1.21f:1.105f;
  stride=portrait?24.45f:37.4f;
  float lampX=1600-subject,lampY=arc(lampX)-11.9f;
  float reach=14.19f*stature;
  startX=1600-gate(stations[0])+reach;
  float px=lampX+reach,phase=(startX-px)/stride;
  float strideWave=sinf(tau*(phase-.02f));
  float apex=sinf(2*tau*(phase-.13f));
  float bob=.97f*apex+.16f*sinf(4*tau*phase);
  // Momentum lags the grip. The lamp catches the next shot at the centre
  // of the lens; the arm is not locked to that position during the walk.
  float handCycle=cosf(tau*(phase-.068f));
  float damp=step(span(0),span(0)-.46f,sec);
  lampX+=(portrait?1.28f:1.88f)*cosf(tau*(phase-.142f))*damp;
  lampY+=(.71f*strideWave-.61f*bob)*damp;
  Vec hip={px,floorAt(px)-(21.88f*stature+bob)};
  Leg legs[2]={legFor(hip,phase,0),legFor(hip,phase,1)};
  Rng rng={6741};
  C copper={255,166,78},shadow={44,15,10};
  for(int n=-18;n<=10;n++){
    if(.5f*n>phase+.0001f)break;
    float x=startX-stride*(n*.5f+.263f)-1.6f;
    float y=floorAt(x)+((n&1)?1.5f:.4f)+(n<0?.032f*sq((float)n):0);
    float slope=grade(x);
    float age=phase-.5f*n;
    float presence=step(6,-.24f,age);
    oval(x,y,4.68f,1.38f,shadow,.44f+.46f*presence,slope,.38f);
    oval(x-.85f,y+.8f,3.69f,.58f,copper,.44f+.44f*presence,slope);
    float time=(phase-.5f*n)*stride/(walkRate*scaleGate());
    if(time>=0&&time<.47f){
      for(int i=0;i<90;i++){
        float duration=.08f+.31f*rnd(i+19),p=time/duration;
        if(p>1)continue;
        float tx=x+(7+16*rnd(i+777))*p+5*(rnd(i+1000)-.5f);
        float ty=floorAt(tx)-31*rnd(i+222)*p*(1-p);
        glow(tx,ty,.96f,.63f,copper,.38f*(1-p));
      }
    }
  }
  // Cast shadows onto the downhill side of the crest.
  for(int i=0;i<2;i++){
    Leg l=legs[i];Vec fp={l.foot.x,floorAt(l.foot.x)+.72f};
    line(fp,fp+Vec{32,4.9f+32*grade(px)},1.4f,1.1f,{39,12,5},.61f,2);
    line(fp+Vec{29,4.58f+29*grade(px)},fp+Vec{69,10.26f+69*grade(px)},1.1f,1.5f,{27,10,7},.31f,4);
  }
  oval(px+74,arc(px+74)+12,27,3.1f,{30,9,6},.43f,.132f+grade(px+74),3);
  Vec neck=hip+Vec{-3.41f*stature+.51f*strideWave,-14.02f*stature+.28f*apex};
  C dark={12.5f,10,13}, far={29,19,20},rust={110,57,28},sun={242,143,81};
  auto limb=[&](Leg l,C c,bool front){
    Vec k=l.knee,f=l.foot;
    line(hip,k,2.61f*stature,1.85f*stature,c);
    line(k,f,1.84f*stature,1.30f*stature,c);
    line(k+(f-k)*.23f,f+(k-f)*.3f,1.85f,1.22f,c);
    line(f+Vec{.58f,.55f},l.tip,1.57f,1.17f,c);
    line(f+Vec{1.08f,1.71f},l.tip+Vec{-.37f,.95f},.51f,.5f,c);
    if(front)line(k+Vec{-1.55f,0},f+Vec{-1,0},.29f,.2f,rust,.52f);
  };
  auto arm=[&](Leg l,bool front){
    C c=front?dark:far;
    Vec shoulder=neck+Vec{-.37f,2};
    Vec elbow=shoulder+Vec{1.81f+5.15f*l.swing,8.41f-1.0f*l.swing}*stature;
    Vec hand=elbow+Vec{-4.68f+3.23f*l.swing,5.63f+2.31f*l.swing}*stature;
    if(front){
      hand={px-reach+.85f+1.87f*handCycle,lampY-6.94f+.23f*strideWave};
      Vec fore=hand-shoulder;
      float stretch=max(1.f,fore.len());
      elbow=shoulder+fore*.518f-fore.perp()*(sqrtf(max(.18f,sq(9.45f*stature)-sq(stretch*.5f)))/stretch);
      line(elbow,hand,1.27f,1.03f,c);
      line(elbow+Vec{.3f,.95f},hand+Vec{0,.61f},.29f,.42f,{147,72,32});
    }
    line(shoulder,elbow,1.93f,1.26f,c);
    if(!front)line(elbow,hand,1.29f,.96f,c);
    oval(hand.x,hand.y,1.09f,1.23f,front?C{56,31,21}:far);
    if(front){
      float lx=lampX,ly=lampY;
      line(hand,{lx-1.94f,ly-2.74f},.46f,.32f,dark);
      line(hand,{lx+1.94f,ly-2.74f},.48f,.32f,dark);
      line({lx,ly-1.77f},{lx,ly+2.28f},2.59f,2.4f,{97,44,15});
      oval(lx,ly-3.1f,3.1f,1.03f,dark);
      oval(lx,ly+3.1f,3.1f,.84f,dark);
      oval(lx,ly,1.9f,2.58f,{255,208,132});
      catchlight(lx,ly,.70f+.105f*sinf(sec*11.4f)+.082f*cosf(sec*6.4f)+.21f*step(.81f,1,progress),.86f);
      glow(lx,ly+16,14,4,{255,136,47},.47f);
    }
  };
  limb(legs[1],far,false);arm(legs[1],false);
  limb(legs[0],dark,true);
  line(hip+Vec{.16f,-.7f},neck+Vec{0,3},3.61f*stature,3.94f*stature,dark);
  tri(hip+Vec{1,-8},hip+Vec{6.1f+.58f*apex,1.05f+.28f*strideWave},hip+Vec{-1,1},far);
  line(hip+Vec{-.64f,-1},neck+Vec{-.65f,1},2.84f,3.63f,dark);
  line(hip+Vec{2.35f,-.38f},hip+Vec{-3.61f,-.6f},.75f,.84f,dark);
  line(hip+Vec{-3.6f,-1.8f},neck+Vec{-4,3},.41f,.39f,rust,.74f);
  // Jacket, rolled pack, small top strap and cap.
  Vec pack=neck+Vec{5.13f*stature,1.47f+.42f*apex};
  line(pack,pack+Vec{2.19f,7.53f}*stature,3.36f*stature,3.23f*stature,{25,18,20});
  line(pack+Vec{2.62f,1.8f},pack+Vec{4.53f,7.7f},1.36f,1.2f,{34,22,24});
  line(pack+Vec{1,-1.67f},pack+Vec{3,5.2f},.53f,.19f,{82,45,31},.48f);
  line(pack+Vec{.24f,1.12f},pack+Vec{3.06f,.37f},.48f,.41f,dark);
  line(pack+Vec{3,7},pack+Vec{5.06f,11+.46f*apex},.35f,.25f,dark);
  line(neck+Vec{2,1.2f},neck+Vec{.2f,-1.4f},1.9f,1.56f,dark);
  Vec head=neck+Vec{-2.07f+.13f*apex,-3.12f+.24f*strideWave}*stature;
  line(neck+Vec{0,.66f},head,1.84f,1.5f,dark);
  oval(head.x,head.y,2.62f*stature,3.05f*stature,dark);
  oval(head.x-.84f,head.y+.72f,1.65f,2.49f,{38,21,19});
  line(head+Vec{-.7f,-1.55f},head+Vec{-4.83f,-.78f},.86f,.32f,dark);
  line(head+Vec{-.08f,-3.41f},head+Vec{-2.1f,-2.59f},.24f,.46f,sun,.54f);
  // A short scarf lifts in the turbulent layer directly behind the pack.
  Vec cloth=neck+Vec{6,1.3f+1.33f*sinf(sec*5.8f)};
  line(neck,cloth,1.45f,.92f,{137,59,23});
  line(cloth,cloth+Vec{4.13f,1.8f*sinf(sec*6.f-1.4f)},.94f,.31f,{105,47,21});
  line(head+Vec{-2.39f,-1},head+Vec{-2.78f,.86f},.29f,.32f,sun,.7f);
  arm(legs[0],true);
  // Wind-driven granular layer, a low skimming band of sand over the plane.
  for(int i=0;i<4100;i++){
    float z=sq(rng.r()),t=sec*(.7f+.58f*rng.r());
    float x=frac(rng.r()+(90+t*10)*t*(1+z*1.6f)/1660)*1660-30;
    float a=rng.r(),d=(rng.r()-.59f)*(9+55*a*a)+6*sinf(t*3+12*a)+300*z*z;
    float y=arc(x)+d;
    float den=step(-.38f,.84f,noise(x*.008f-1.12f*sec,d*.031f))*(.43f+.57f*rng.r());
    if(den>.03f)line({x,y},{x+1.4f+z*4.25f,y+grade(x)-.5f*z},.28f+.2f*z,.14f,copper,(.45f-.121f*z)*den);
  }
}
