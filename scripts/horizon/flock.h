// Migrating geese. Project a three-joint wing with varying dihedral, sweep,
// roll and a delayed upstroke. The far wing passes behind the breast.
void goose(float x,float y,float s,float phase,float flap,float bank,float pitch,C tint,float lightPower){
  float coast=1-flap;
  float upstroke=flap*step(-.23f,.88f,-cosf(phase));
  float power=flap*step(-.04f,.78f,cosf(phase));
  float theta=phase+.12f*sinf(phase);
  float humerus=.68f*flap*sinf(theta)-.159f-.031f*coast;
  float ulna=flap*.89f*sinf(theta-.47f)-.08f+.36f*upstroke;
  float primary=.88f*flap*sinf(theta-.91f)+.29f*upstroke+.12f*coast;
  float yaw=.77f+.042f*sinf(.55f*sec+phase*.08f);
  float breadth=sqrtf(1-yaw*yaw);
  C copper={245,162,83},rim={242,195,125};
  auto project=[&](float forward,float lateral,float vertical){
    float z=forward*breadth-lateral*yaw;
    float k=s*(1.f+.00082f*z);
    return Vec{x+k*(forward*yaw+lateral*breadth),y+k*(vertical+pitch*forward+lateral*bank+.048f*z)};
  };
  auto stroke=[&](Vec a,Vec b,float u,float v,C pigment,float alpha=1.f){
    line(a,b,s*u,s*v,pigment,alpha);
  };
  auto wing=[&](int side){
    float q=float(side),span=1-.133f*upstroke;
    float l1=span*7.1f*cosf(humerus);
    float l2=l1+span*8.6f*cosf(ulna);
    float l3=l2+span*(11.2f-2.5f*upstroke)*cosf(primary);
    float z1=7.1f*sinf(humerus)-1.29f;
    float z2=z1+8.6f*sinf(ulna);
    float z3=z2+11.2f*sinf(primary);
    float sweep=6.5f-3.98f*upstroke;
    float feather=-1.23f-5.9f*upstroke;
    float tip=feather-1.64f;
    Vec front[5]={project(2.9f,0,-1.4f),project(4.5f,l1*q,z1),
      project(sweep,q*l2,z2),project(mix(sweep,feather,.46f),q*mix(l2,l3,.57f),mix(z2,z3,.57f)-.35f),
      project(tip,q*l3,z3)};
    Vec rear[5]={project(-4.9f,0,.49f),project(-3.94f,l1*q,z1+2.15f),
      project(-2.7f-3.2f*upstroke,l2*q,z2+2.27f),project(feather-2.32f,q*mix(l2,l3,.51f),mix(z2,z3,.55f)+1.4f),
      project(tip-.65f,q*l3,z3+.43f)};
    float frontWing=side<0?1.f:.76f;
    C shadow=tint*(side<0?.72f:1.18f);
    for(int i=0;i<4;i++){
      C upper=shadow*(.86f+.36f*power+.066f*i);
      quad(front[i],front[i+1],rear[i+1],rear[i],upper);
      stroke(front[i],front[i+1],i<2?.83f:.61f,i<3?.64f:.15f,upper);
      stroke(rear[i],rear[i+1],i<3?.66f:.42f,i<3?.54f:.08f,shadow);
      if(lightPower>.15f){
        stroke(front[i],front[i+1],.24f,.14f,copper,.22f*lightPower*frontWing);
        stroke(rear[i],rear[i+1],.23f,.105f,rim,.31f*lightPower);
      }
    }
    // Separate the primaries into a small fan on the downstroke.
    for(int n=0;n<4;n++){
      float part=.19f*n;
      float vent=(.55f+power*.33f+.27f*coast)*n;
      Vec root=mix(front[3],rear[3],.2f+part);
      Vec end=project(tip+.74f-vent,q*(l3+.56f-.47f*n),z3+.31f*n+.41f*power*n);
      stroke(root,end,.53f,.073f,shadow,.95f);
    }
  };
  wing(1);
  auto spine=[&](float a,float b){return project(a,0,b);};
  Vec tail=spine(-11.7f,-.01f),chest=spine(2.3f,.18f);
  stroke(tail,spine(-5.3f,.5f),1.14f,1.55f,tint);
  stroke(spine(-8.15f,.41f),spine(-.29f,0),1.11f,2.37f,tint);
  stroke(spine(-.1f,0),chest,2.3f,2.18f,tint);
  stroke(chest,spine(7.2f,-.44f),2.16f,.86f,tint);
  stroke(spine(6.83f,-.46f),spine(12.07f,-1.86f),.86f,.77f,tint);
  stroke(spine(11.34f,-1.76f),spine(13.2f,-1.86f),1.14f,.91f,tint);
  stroke(spine(13.27f,-1.85f),spine(16.24f,-1.48f),.65f,.14f,tint);
  if(lightPower>.15f){
    stroke(spine(6.6f,.29f),spine(10.51f,-.77f),.28f,.16f,copper,.58f*lightPower);
    stroke(spine(.04f,2.17f),spine(5.7f,.93f),.38f,.25f,rim,.89f*lightPower);
    stroke(spine(11.36f,-1.24f),spine(12.f,-1.36f),.48f,.29f,rim,.73f*lightPower);
  }
  wing(-1);
}
void flying(float t){
  float arcOfFlight=sq(sinf(progress*pi));
  float rise=step(0,.536f,t)*step(span(3),span(3)-.514f,t);
  float heading=grade(subject);
  // Two loose echelons. Keep the space immediately in front of the leader
  // free. Every bird has an individual beat and a short gliding phase.
  const float behind[7]={59,94,136,174,214,260,297};
  const float level[7]={-15,13,-29,-5,-41,3,-22};
  for(int layer=0;layer<2;layer++){
    Rng rng={8649u+(unsigned)layer};
    for(int i=layer?6:5;i>=0;i--){
      float phase=rng.r()*tau;
      float offset=behind[i]+(layer?0:286)+rng.s()*4.8f;
      float dx=subject-offset+6.f*sinf(1.26f*t+phase);
      float hover=6.2f*sinf(2.47f*t+phase);
      float height=layer?39.8f-level[i]:39.f-level[i]*.81f;
      float dy=arc(dx)-height+hover-arcOfFlight*(layer?10.f:-3.f);
      float wing=step(-.73f,.44f,cosf(2.21f*t+phase));
      float scale=layer?.66f+.234f*rng.r():.28f+.194f*rng.r();
      float beat=phase+tau*(1.72f+.51f*rng.r())*t;
      float tilt=.135f*sinf(phase+t*1.68f);
      goose(dx,dy,scale,beat,wing,tilt,-.01f+.052f*cosf(2.47f*t+phase),
         layer?C{35,32,34}:C{72,68,71},layer?.23f:0);
    }
  }
  // Four strong beats, glide on the updraft, bank and coast into the next shot.
  float flap=step(.032f,.325f,t)*step(2.54f,2.18f,t)*(1-.92f*step(.91f,1.21f,t)*step(1.71f,1.45f,t));
  float phase=tau*(1.94f*t+.023f*sinf(5.1f*t))+.96f;
  float lift=arcOfFlight*(21.3f+2.85f*sinf(4.25f*t))+rise*(portrait?23.4f:16.67f);
  float y=arc(subject)-11.9f-lift-flap*1.67f*cosf(phase-.37f);
  float scale=portrait?1.87f:1.61f;
  float bank=.037f+rise*(.224f*sinf(2.64f*t-1.81f));
  float pitch=-.032f+heading*.49f-.074f*rise*cosf(pi*progress);
  float x=subject-2.83f*scale;
  goose(x,y-1.51f*scale,scale,phase,flap,bank,pitch,{21,19,21},1);
  // A glancing reflection follows the breast in the two cuts. Mid-flight
  // the silhouette and wing action take precedence over the lens bloom.
  float alight=1-rise;
  // Set the highlight into the lit feathers, above the outline.
  float breastX=subject-1.22f*alight,breastY=y-1.47f*alight;
  glow(breastX,breastY,18,8,{242,135,44},.078f+.081f*alight);
  catchlight(breastX,breastY,.164f+.54f*alight,.61f+.26f*alight);
  glow(subject,arc(subject)-4,65,24,{238,153,63},.135f);
}
