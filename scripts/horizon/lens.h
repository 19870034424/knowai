// Horizon film. 1600x900 gate, 60 fps, centre-of-shutter sampling. Textures are in linear image coordinates.
using uint32_t=unsigned int;
extern "C" __attribute__((import_module("env"),import_name("expf"))) float expf(float);
extern "C" __attribute__((import_module("env"),import_name("sinf"))) float sinf(float);
extern "C" __attribute__((import_module("env"),import_name("cosf"))) float cosf(float);
#define sqrtf __builtin_sqrtf
#define fabsf __builtin_fabsf
#define floorf __builtin_floorf
extern "C" __attribute__((import_module("env"),import_name("powf"))) float powf(float,float);
extern "C" __attribute__((import_module("env"),import_name("atan2f"))) float atan2f(float,float);
extern "C" __attribute__((import_module("env"),import_name("asinf"))) float asinf(float);
extern "C" __attribute__((import_module("env"),import_name("logf"))) float logf(float);
extern "C" __attribute__((import_module("env"),import_name("acosf"))) float acosf(float);
extern "C" __attribute__((import_module("env"),import_name("log2f"))) float log2f(float);
#define ceilf __builtin_ceilf
using u8=unsigned char;
using u32=uint32_t;
const float pi=3.14159265f,tau=pi*2;
const char *names[7]={"sand","rail","sea","meadow","tea","snow","orbit"};
constexpr int fps=60;
constexpr int durations[7]={252,168,180,156,132,156,216};
constexpr float span(int shot){return float(durations[shot])/fps;}
bool portrait;
float subject;
int scene,W,H;
float mul,inv,sec,progress;
struct Vec {
  float x,y;
  Vec operator+(Vec b)const{return {x+b.x,y+b.y};}
  Vec operator-(Vec b)const{return {x-b.x,y-b.y};}
  Vec operator*(float f)const{return {x*f,y*f};}
  Vec perp()const{return {-y,x};}
  float dot(Vec b)const{return x*b.x+y*b.y;}
  float len()const{return sqrtf(x*x+y*y);}
};
struct C {
  float r,g,b;
  C operator+(C q)const{return {r+q.r,g+q.g,b+q.b};}
  C operator-(C q)const{return {r-q.r,g-q.g,b-q.b};}
  C operator*(C q)const{return {r*q.r,g*q.g,b*q.b};}
  C operator*(float f)const{return {r*f,g*f,b*f};}
  C &operator+=(C q){r+=q.r;g+=q.g;b+=q.b;return *this;}
  C &operator*=(float f){r*=f;g*=f;b*=f;return *this;}
  float lum()const{return r*.27f+g*.64f+b*.09f;}
};
const C white={255,255,255},black={0,0,0};
template<typename T> inline T min(T a,T b){return a<b?a:b;}
template<typename T> inline T max(T a,T b){return a>b?a:b;}
template<typename T> inline T mix(T a,T b,float t){return a+(b-a)*t;}
inline float sq(float x){return x*x;}
inline float sat(float v){return min(max(v,0.f),1.f);}
inline float smooth(float v){v=sat(v);return v*v*(3.f-2*v);}
inline float step(float a,float b,float v){return smooth((v-a)/(b-a));}
inline float limit(float a,float b,float x){return min(max(a,x),b);}
inline float frac(float x){return x-floorf(x);}
inline float expn(float x){return expf(-x);}
inline float bell(float x){return expn(x*x);}
inline float soft(float x){return 1/(1+x*x);}
inline float gauss(float x,float y){return expn(x*x+y*y);}
inline float arc(float x){float u=sq((x-800)*.00125f);return 477+u*(96+3*u);}
inline float grade(float x){float d=x-800;return d*(.0003f+.0000000000293f*d*d);}
inline u32 hash(u32 x){x^=x>>16;x*=0x7feb352du;x^=x>>15;x*=0x846ca68bu;x^=x>>16;return x;}
inline float rnd(u32 i){return (float)(hash(i)>>8)*(1.f/16777216);}
struct Rng {
  u32 seed;
  float r(){seed=seed*1664525u+1013904223u;return (seed>>8)*(1.f/16777216);}
  float between(float a,float b){return mix(a,b,r());}
  float s(){return r()*2-1;}
};
static float field[512][512];
inline float noise(float x,float y){
  int i=(int)floorf(x),j=(int)floorf(y); float a=smooth(x-i),b=smooth(y-j);
  float *p=field[j&511],*q=field[(j+1)&511];
  return mix(mix(p[i&511],p[(i+1)&511],a),mix(q[i&511],q[(i+1)&511],a),b);
}
inline float fb(float x,float y){
  return .60f*noise(x,y)+.269f*noise(1.94f*x-.87f*y+13,.87f*x+1.94f*y)+.131f*noise(x*3.31f-y*2.91f,.2f+y*3.31f+x*2.91f);
}
float edge[7][33]={
  {569,559,550,542,534,527,521,515,510,505,501,497,495,492,491,490,490,490,491,493,495,498,502,506,510,515,520,526,533,540,547,556,564},
  {574,568,562,555,549,544,538,534,530,526,523,520,518,517,515,514,514,514,515,516,518,520,523,526,530,534,538,543,548,554,560,567,573},
  {581,577,574,571,568,565,563,561,559,557,556,554,553,553,552,552,552,552,552,552,553,554,556,557,559,561,563,565,568,571,574,577,581},
  {610,601,591,582,575,566,559,552,546,539,534,530,526,523,520,518,518,518,519,521,524,527,531,536,541,547,554,562,569,578,587,597,606},
  {545,533,523,515,507,501,495,489,485,481,478,475,473,471,469,469,468,468,469,470,472,474,477,480,484,488,494,499,506,514,523,533,544},
  {621,613,606,597,590,584,578,573,569,565,562,559,557,556,555,554,554,555,556,558,560,563,566,570,574,579,584,590,596,602,610,617,624},
  {557,546,536,526,517,509,502,495,489,484,481,477,475,473,471,470,470,470,471,473,475,479,482,486,491,497,504,510,518,526,535,545,556}
};
const int tw=1672,th=941;
C plate[th*tw];
C frame[1920*1080],base[1920*1080];
u8 raw[1920*1080*3];
inline float texEdge(float x){
  float f=limit(0,31.99999f,x*.02f);int k=(int)f;float u=f-k;
  float* e=edge[scene];float a=e[k],b=e[k+1],m=k?(.5f*(b-e[k-1])):b-a,n=k<31?(.5f*(e[k+2]-a)):b-a;
  return mix(a,b,smooth(u))+u*(1-u)*((1-u)*m-u*n);
}
inline C bilerp(const C* p,int w,int h,float x,float y){
 x=limit(0,w-1.001f,x); y=limit(0,h-1.001f,y);
 int j=(int)y,i=(int)x;p+=j*w+i;
 return mix(mix(p[0],p[1],x-i),mix(p[w],p[w+1],x-i),y-j);
}
inline C tex(float u,float v){return bilerp(plate,tw,th,u,v);}
inline C still(float x,float y){return bilerp(base,W,H,x*mul-.5f,y*mul-.5f);}
inline C photo(float x,float d){
  float z=texEdge(x),s=d>=0?min(1.036f,(th-z-3)/(900-arc(x))):min(1.03f,(z-2)/arc(x));
  // Keep level of the rim, sample in local surface coordinates
  return tex(x*1.044375f,z+s*d);
}
inline void alpha(C &pix,C c,float a){pix=mix(pix,c,sat(a));}
inline void light(C &pix,C c,float a){pix+=c*a;}
template<class Op> inline void rect(float x0,float y0,float x1,float y1,Op fn){
  int ax=max(0,int(x0*mul)),bx=min(W-1,int(x1*mul)),ay=max(0,int(y0*mul)),by=min(H-1,int(y1*mul));
  for(int j=ay;j<=by;j++)for(int i=ax;i<=bx;i++)fn(frame[j*W+i],(i+.5f)*inv,(j+.5f)*inv);
}
inline void glow(float x,float y,float rx,float ry,C c,float power=1){
  rect(x-2.75f*rx,y-2.75f*ry,x+2.75f*rx,y+2.75f*ry,[&](C &p,float u,float v){
    float d=sq((u-x)/rx)+sq((v-y)/ry);
    if(d<7)light(p,c,power*expn(d));
  });
}
inline void oval(float x,float y,float rx,float ry,C c,float a=1,float slope=0,float blur=0){
  float margin=1.2f*inv+blur;
  float dy=ry+margin+rx*fabsf(slope);
  rect(x-rx-margin,y-dy,x+rx+margin,y+dy,[&](C &p,float u,float v){
    float dx=u-x,dy=v-y-dx*slope;float q=sqrtf(sq(dx/rx)+sq(dy/ry));
    alpha(p,c,a*sat(.5f+(1-q)*min(rx,ry)/margin)*min(1.f,2*min(rx,ry)*mul));
  });
}
inline void line(Vec a,Vec b,float r0,float r1,C c,float opacity=1.f,float blur=0){
  Vec d=b-a;float invd=1/(d.dot(d)+.0001f);
  float edge=inv+blur, pad=max(r0,r1)+edge;
  rect(min(a.x,b.x)-pad,min(a.y,b.y)-pad,max(a.x,b.x)+pad,max(a.y,b.y)+pad,[&](C &p,float x,float y){
    Vec pt={x-a.x,y-a.y};float t=sat(pt.dot(d)*invd),r=mix(r0,r1,t);
    float dist=(pt-d*t).len();
    alpha(p,c,opacity*sat(.5f+(r-dist)/edge)*min(1.f,2*r*mul+.18f));
  });
}
inline void tri(Vec a,Vec b,Vec c,C color,float opacity=1.f){
  Vec n0=(b-a).perp(),n1=(c-b).perp(),n2=(a-c).perp();
  float sign=n0.dot(c-a)>0?1:-1;
  n0=n0*(sign*mul/(.0001f+n0.len())); n1=n1*(sign*mul/(.0001f+n1.len()));n2=n2*(sign*mul/(.0001f+n2.len()));
  rect(min(a.x,min(b.x,c.x))-inv,min(a.y,min(b.y,c.y))-inv,max(a.x,max(b.x,c.x))+inv,max(a.y,max(b.y,c.y))+inv,[&](C &p,float x,float y){
    Vec pos={x,y};
    alpha(p,color,opacity*sat(.5f+min(n0.dot(pos-a),min(n1.dot(pos-b),n2.dot(pos-c)))));
  });
}
inline void quad(Vec a,Vec b,Vec c,Vec d,C col,float opacity=1.f){
  tri(a,b,c,col,opacity);tri(a,c,d,col,opacity);
}
inline void parallel(void(*fn)(int,int)){fn(0,H);}
void init(int width){
  W=width;H=W*9/16;mul=W/1600.f;inv=1.f/mul;
  for(int j=0;j<512;j++)for(int i=0;i<512;i++)field[j][i]=rnd(511+j*512+i)*2-1;
  for(int i=0;i<tw*th;i++)plate[i]={(float)raw[3*i],(float)raw[3*i+1],(float)raw[3*i+2]};
  for(int j=0;j<H;j++)for(int i=0;i<W;i++){
    float x=(i+.5f)*inv,y=(j+.5f)*inv,d=y-arc(x);
    // The flight and winter light come from screen left. Keep the window
    // there as well; only the action in this take is staged in reverse.
    C a=photo(scene==4?1600.f-x:x,d);
    if(scene==4){
      // The macro lens looks through a polariser. Hold the window below the bead.
      float hot=step(87,222,a.lum())*step(730,1475,x);
      float water=step(78,121,d);
      a*=1.f-.248f*hot-.137f*water-.092f*step(25,79,d);
      float ash=step(4,-164,d);
      a=mix(a,C{6,14,26}+a*C{.70f,.73f,.80f},.77f*ash);
      a+=C{10,14,20}*step(20,290,d);
      a+=C{22,13,8}*(step(995,368,x)*step(184,93,d)*step(-82,8,d));
    }
    base[j*W+i]=a;
  }
}
inline u8 channel(float x){return (u8)limit(0,255,x+.5f);}
void encode(int a,int b){
 for(int i=a*W;i<b*W;i++){
   C p=frame[i];
   float d=(rnd(i+0x45678)-.5f)*.85f;
   raw[3*i]=channel(p.r+d); raw[3*i+1]=channel(p.g+d);raw[3*i+2]=channel(p.b+d);
 }
}
