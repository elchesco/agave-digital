#version 300 es
precision highp float; uniform sampler2D tC,tA; uniform vec2 uRes; uniform float uR; uniform int uCapa; out vec4 o;

// ids 60 a 79: contorno normal; 80 a 89: contorno fino; 90 y más: pintado sobre la forma, sin contorno
bool fina(float i){return (i>=52.&&i<60.)||i>=80.;}
bool pintado(float i){return (i>=46.&&i<60.)||i>=90.;}
// uCapa: 0 todo, 1 sin piel, 2 solo piel, 3 solo trenza
void main(){ ivec2 f=ivec2(gl_FragCoord.xy),mx=ivec2(uRes)-1; vec4 c=texelFetch(tC,f,0),a=texelFetch(tA,f,0); float ln=0.;
 for(int k=0;k<3;k++){ float R=uR*(k==0?1.:k==1?.66:.33); int N=k==0?28:k==1?18:10; for(int i=0;i<N;i++){ float g=6.2831853*(float(i)+.5)/float(N); vec2 d=vec2(cos(g),sin(g))*R; ivec2 q=clamp(f+ivec2(round(d)),ivec2(0),mx); vec4 b=texelFetch(tA,q,0);
   if((a.x==9.&&b.x==12.)||(a.x==12.&&b.x==9.)) continue; bool fondo=(a.x<.5)!=(b.x<.5);
   if(fondo) ln=1.;
   else if(a.x>.5){ bool chico=(a.x==7.||a.x==8.||b.x==7.||b.x==8.||a.x==26.||b.x==26.||a.x==46.||b.x==46.||a.x==49.||b.x==49.||fina(a.x)||fina(b.x)); if(a.x!=b.x&&!chico&&k>0) ln=1.; if(a.x!=b.x&&chico&&k>1&&!(a.x==7.||b.x==7.||a.x==26.||b.x==26.||pintado(a.x)||pintado(b.x))) ln=1.;
     if(abs(a.y-b.y)>.17&&k>0) ln=1.; vec3 na=vec3(a.zw,sqrt(max(0.,1.-dot(a.zw,a.zw)))),nb=vec3(b.zw,sqrt(max(0.,1.-dot(b.zw,b.zw)))); if(k>1&&dot(na,nb)<.35) ln=1.; } } }
 vec3 L=vec3(.095,.055,.135); o=ln>.5?vec4(L,1.):vec4(c.rgb*c.a,c.a);
 bool piel=a.x==3.||a.x==13.||a.x==11.;
 if(uCapa==1&&piel) o=vec4(L,1.);
 if(uCapa==2&&(!piel||ln>.5)) o=vec4(0.);
 if(uCapa==3){ bool t=a.x==15.||a.x==16.; for(int k=0;k<2;k++) for(int i=0;i<20&&!t;i++){ float g=6.2831853*(float(i)+.5)/20.; vec4 b=texelFetch(tA,clamp(f+ivec2(round(vec2(cos(g),sin(g))*uR*(k==0?1.:.5))),ivec2(0),mx),0); t=b.x==15.||b.x==16.; } if(!t) o=vec4(0.); } }
