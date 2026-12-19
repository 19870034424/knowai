extern "C" {
__attribute__((visibility("default"))) u8* input(){return raw;}
__attribute__((visibility("default"))) float travelAt(int shot,float time){return stations[shot]+travel(shot,time);}
__attribute__((visibility("default"))) void prepare(int id,int w,int phone){portrait=phone;scene=id;init(w);if(scene==4)focusPlate();}
__attribute__((visibility("default"))) void keepDune(){__builtin_memcpy(leadIn,base,W*H*sizeof(C));}
__attribute__((visibility("default"))) void draw(int now){
  // Integrate moving water, grass and powder over a half-frame shutter.
  // The two Gauss samples are symmetric about the centre of one exposure.
  bool split=(scene==2||scene==3||scene==5) && W>1200;
  for(int pass=0;pass<=(split?1:0);pass++){
    sec=(float(now)+.5f+(split?(pass?.14433757f:-.14433757f):0.f))/fps;
    progress=sec/span(scene);
    subject=position(scene,sec);
    __builtin_memcpy(frame,base,W*H*sizeof(C));
    render();
    if(split){
      if(pass==0)__builtin_memcpy(leadIn,frame,W*H*sizeof(C));
      else for(int k=0;k<W*H;k++)frame[k]=(frame[k]+leadIn[k])*.5f;
    }
  }
  encode(0,H);
}
}
