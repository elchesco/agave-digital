#version 300 es
precision highp float; precision highp int;
uniform vec2 uRes; uniform int uQ; uniform vec3 uBase,uTrim,uSuit; uniform int uMot,uPose,uSolo; uniform float uYaw,uZoom; uniform vec2 uPan;
layout(location=0) out vec4 oC; layout(location=1) out vec4 oA;
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
float ell(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/max(b,1e-4);}
float cap(vec3 p,vec3 a,vec3 b,float ra,float rb){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-mix(ra,rb,h);}
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float hexa(vec2 p,float r){p=abs(p);return max(p.x*.8660254+p.y*.5,p.y)-r;}
float hexaP(vec2 p,float r){p=abs(p);return max(p.y*.8660254+p.x*.5,p.x)-r;}
float seg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.));}
float segT(vec2 p,vec2 a,vec2 b,float ra,float rb){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-mix(ra,rb,h);}
float tri(vec2 p,vec2 a,vec2 b,vec2 c){vec2 e0=b-a,e1=c-b,e2=a-c,v0=p-a,v1=p-b,v2=p-c;vec2 q0=v0-e0*clamp(dot(v0,e0)/dot(e0,e0),0.,1.),q1=v1-e1*clamp(dot(v1,e1)/dot(e1,e1),0.,1.),q2=v2-e2*clamp(dot(v2,e2)/dot(e2,e2),0.,1.);float s=sign(e0.x*e2.y-e0.y*e2.x);vec2 d=min(min(vec2(dot(q0,q0),s*(v0.x*e0.y-v0.y*e0.x)),vec2(dot(q1,q1),s*(v1.x*e1.y-v1.y*e1.x))),vec2(dot(q2,q2),s*(v2.x*e2.y-v2.y*e2.x)));return -sqrt(d.x)*sign(d.y);}

// ids: 1 máscara 2 vivo 3 piel 4 globo ojo 5 pupila 6 traje 7 diente 8 boca 9 capa 10 oro 11 párpado 12 forro
//      20 metal 21 metal oscuro 22 visor 23 foco 24 acento 25 pantalla 26 dígito 27 diente metal
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}
const vec3 HC=vec3(0,0,0);
vec3 cab(vec3 p){vec3 q=p-vec3(0,-1.1,0);q.xz*=rot(uYaw);q.xy*=rot(uPose==1?-.05:.07);q.yz*=rot(.06);return q+vec3(0,-1.1,0);}
float puno(vec3 p){ // puño cerrado: palma y cuatro nudillos; dedos hacia +z
  float d=box(p,vec3(.25,.24,.22),.12);
  for(int i=0;i<3;i++){float x=-.165+.165*float(i);d=smin(d,cap(p,vec3(x,.17,.16),vec3(x,-.06,.25),.098,.092),.02);}
  return d;}
float pulgar(vec3 p){return cap(p,vec3(-.25,-.10,.10),vec3(.05,-.02,.36),.090,.085);}

vec2 cabeza(vec3 p){
  vec3 h=cab(p),q=vec3(abs(h.x),h.yz);
  float d=cap(h,vec3(0,-.40,0),vec3(0,.66,-.04),.64,.615);
  d=smin(d,ell(h-vec3(0,-.72,.10),vec3(.60,.42,.58)),.22);
  d=smin(d,ell(q-vec3(.62,-.10,-.06),vec3(.11,.19,.13)),.05);
  d=smin(d,ell(h-vec3(0,-.55,.50),vec3(.40,.25,.22)),.16);      // hocico
  vec2 r=vec2(d,1.);
  vec3 e=q-vec3(.262,.16,.47); float o=length(e)-.285; r=U(r,vec2(o,4.));
  // párpado: casco un poco mayor, cortado en diagonal (ceño)
  float cej=e.y-.045-.34*(e.x); float pa=max(length(e)-.315,-cej); r=U(r,vec2(pa,11.));
  float na=smin(ell(h-vec3(0,-.16,.80),vec3(.135,.125,.20)),cap(h,vec3(0,.05,.60),vec3(0,-.10,.76),.07,.09),.06); r=U(r,vec2(na,3.));
  return r;}
vec2 capaCuello(vec3 p){ // cuello alto de la capa
  vec3 c=p-vec3(0,0,-.12);float rr=length(c.xz),an=atan(abs(c.x),-c.z);float y=c.y+1.50;
  float R=.74+.44*y;float top=.98+.26*smoothstep(.9,1.75,an)-.10*smoothstep(0.,.9,an);
  float d=abs(rr-R)-.035;d=max(d,(y-top)*.85);d=max(d,-y-.1);float ab=(an-1.80+.42*(y-.45))*max(rr,.3);d=max(d,ab*.8);
  float bor=min(top-y,-ab);return vec2(d*.72,bor<.085?2.:(rr<R?12.:9.));}
vec2 cuerpo(vec3 p){
  vec3 q=vec3(abs(p.x),p.yz);
  float cu=cap(p,vec3(0,-.80,-.06),vec3(0,-1.60,-.10),.40,.46);
  float t=cap(q,vec3(.30,-1.95,-.05),vec3(.78,-1.92,-.05),.52,.46);
  t=smin(t,ell(p-vec3(0,-2.25,.0),vec3(1.02,.78,.64)),.25);
  t=smin(t,cap(p,vec3(0,-2.6,.0),vec3(0,-3.5,.0),.72,.58),.35);
  t=smin(t,cap(q,vec3(.18,-1.45,-.12),vec3(.80,-1.66,-.1),.26,.24),.2);
  vec2 r=vec2(t,6.); r=U(r,vec2(cu,1.));
  // cinturón de campeonato
  float ci=max(abs(length(p.xz*vec2(.92,1.))-.66)-.05,abs(p.y+3.18)-.17); r=U(r,vec2(ci,2.));
  vec3 b=p-vec3(0,-3.18,.70);float he=max(hexaP(b.xy,.36),abs(b.z)-.07);r=U(r,vec2(he-.02,10.));
  return r;}
vec2 brazo(vec3 p,vec3 s,vec3 c,vec3 m,float giro,float inc){
  float a=cap(p,s,c,.34,.25); a=smin(a,ell(p-s-vec3(0,.02,0),vec3(.42,.42,.40)),.12);
  a=smin(a,cap(p,mix(s,c,.35),mix(s,c,.75),.30,.27),.1);
  float f=cap(p,c,mix(c,m,.45),.25,.31); f=smin(f,cap(p,mix(c,m,.40),m,.31,.19),.08);
  vec2 r=vec2(smin(a,f,.08),3.);
  vec3 dir=normalize(m-c); vec3 w=p-mix(c,m,.80); float al=dot(w,dir);float mu=max(length(w-dir*al)-.285,abs(al)-.15)-.02;
  r=U(r,vec2(mu,2.));
  return r;}
vec2 mano(vec3 p,vec3 m,vec3 dir,float giro){ // y local = dir
  vec3 y=normalize(dir),x=normalize(cross(y,vec3(sin(giro),0.,cos(giro)))),z=cross(x,y); vec3 l=p-m-y*.24; l=vec3(dot(l,x),dot(l,y),dot(l,z))/1.18;
  vec2 r=vec2(puno(l),3.);r=U(r,vec2(pulgar(l),13.));r.x*=1.18;return r;}
vec2 capa(vec3 p){ // capa que cae por atrás y vuela a un lado
  vec3 q=p; float y=-(p.y+1.55); if(y<-.5) return vec2(1e2,9.);
  float an=atan(p.x,-p.z-.05); float vu=.10*y*y;
  float R=1.02+.34*y+.07*sin(an*7.+y*1.5)*smoothstep(.1,1.2,y); vec3 c=p-vec3(-vu*.6,0,-.30-.10*y);
  float rr=length(c.xz*vec2(1.,1.25)); float d=abs(rr-R)-.035; float a=atan(abs(c.x),-c.z);
  d=max(d,(a-1.62)*rr*.8); d=max(d,-y-.05); return vec2(d*.6,c.z*0.+(rr<R?12.:9.));}
vec2 luchador(vec3 p){
  if(uSolo==1){vec2 k=cabeza(p);float cu=cap(p,vec3(0,-.80,-.06),vec3(0,-1.60,-.10),.40,.46);k=U(k,vec2(max(cu,-(p.y+1.42)),1.));return k;}
  vec2 r=U(cabeza(p),cuerpo(p)); r=U(r,capaCuello(p)); r=U(r,capa(p));
  if(uPose==1){ // brazos cruzados
    vec3 s1=vec3(-1.18,-1.98,0.),c1=vec3(-1.22,-2.72,.42),m1=vec3(.30,-2.50,.90);
    vec3 s2=vec3(1.18,-1.98,0.),c2=vec3(1.22,-2.78,.40),m2=vec3(-.42,-2.72,.74);
    r=U(r,brazo(p,s2,c2,m2,0.,0.)); r=U(r,brazo(p,s1,c1,m1,0.,0.));
    r=U(r,mano(p,m1,vec3(1.,.10,-.05),0.));
  } else { // puño arriba y mano en la cintura
    vec3 s1=vec3(-1.16,-1.86,0.),c1=vec3(-1.98,-1.78,.22),m1=vec3(-1.92,-.82,.40);
    vec3 s2=vec3(1.18,-1.98,0.),c2=vec3(1.86,-2.66,-.02),m2=vec3(1.02,-3.06,.46);
    r=U(r,brazo(p,s1,c1,m1,0.,0.)); r=U(r,mano(p,m1,vec3(.04,1.,.05),0.));
    r=U(r,brazo(p,s2,c2,m2,0.,0.)); r=U(r,mano(p,m2,vec3(-.85,-.30,.10),0.));
  }
  return r;}

// ---------- robot bicho ----------
float tubo(vec3 p,vec3 a,vec3 b,vec3 c,float r,out float t){ // bezier cuadrática muestreada
  float d=1e3;t=0.;vec3 pr=a;for(int i=1;i<=10;i++){float k=float(i)/10.;vec3 q=mix(mix(a,b,k),mix(b,c,k),k);vec3 pa=p-pr,ba=q-pr;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);float e=length(pa-ba*h);if(e<d){d=e;t=(float(i)-1.+h)/10.;}pr=q;}return d-r;}
vec2 pinza(vec3 p,float s){p/=s;float m=length(p)-.26;vec2 r=vec2(m,21.);
  vec3 q=vec3(abs(p.x),p.yz);float a=max(abs(length(q.xy-vec2(.02,.52))-.36)-.11*(1.-.55*smoothstep(.3,.95,p.y)),abs(q.z)-.12);a=max(a,-(q.x-.06));a=max(a,-(.12+q.y));r=U(r,vec2(a-.02,24.));r.x*=s;return r;}
vec2 bicho(vec3 p){
  vec3 q=vec3(abs(p.x),p.yz);
  float cab=ell(p-vec3(0,0,0),vec3(1.25,.98,.95)); cab=smax(cab,-(p.y+.62),.10); vec2 r=vec2(cab,20.);
  float vis=box(p-vec3(0,.02,.62),vec3(1.02,.36,.42),.30); r=U(r,vec2(vis,21.));
  float hue=box(p-vec3(0,.02,.98),vec3(.88,.24,.20),.20); if(hue<vis+.0) r=U(r,vec2(hue-.0,22.));
  float fo=length(q-vec3(.40,.02,1.02))-.235; r=U(r,vec2(fo,23.));
  float pa=max(length(q-vec3(.40,.02,1.02))-.262,-(q.y-.10-.42*(q.x-.40))); r=U(r,vec2(pa,20.));
  float cj=box(p-vec3(0,-.72,.10),vec3(.86,.18,.70),.14); r=U(r,vec2(cj,21.));
  // mandíbulas
  vec3 m=q-vec3(.50,-.86,.72); float md=max(abs(length(m.xy-vec2(-.20,.0))-.42)-.10,abs(m.z)-.10);md=max(md,-(m.x+.20));md=max(md,m.y-.25);r=U(r,vec2(md-.03,24.));
  // antenas
  float t;float an=tubo(q,vec3(.72,.66,0),vec3(.98,1.22,.0),vec3(1.50,1.06,.1),.055,t);r=U(r,vec2(an,21.));r=U(r,vec2(length(q-vec3(1.54,1.04,.1))-.16,24.));
  // cuerpo de escarabajo
  float cu=ell(p-vec3(0,-2.35,-.25),vec3(1.62,1.62,1.25)); r=U(r,vec2(cu,20.));
  float pn=ell(p-vec3(0,-2.25,.18),vec3(1.05,1.12,1.02)); r=U(r,vec2(pn,21.));
  float pt=box(p-vec3(0,-1.66,1.02),vec3(.60,.31,.20),.09); r=U(r,vec2(pt,24.)); float ps=box(p-vec3(0,-1.66,1.17),vec3(.50,.21,.10),.05); r=U(r,vec2(ps,25.));
  // brazos de manguera
  for(int i=0;i<3;i++){float k=float(i);vec3 a=vec3(1.25,-1.65-.55*k,.25),b=vec3(2.6+.1*k,-.4-.95*k,.3),c=i==0?vec3(2.75,.95,.75):i==1?vec3(3.35,-1.35,.9):vec3(2.9,-3.1,.9);float tt;float d=tubo(q,a,b,c,.155+.018*0.,tt);
    d-=.022*smoothstep(-.2,.5,sin(tt*58.)); r=U(r,vec2(d*.9,21.)); vec3 l=q-c; float g=i==0?.15:i==1?1.0:1.75; l.xy*=rot(g); r=U(r,pinza(l-vec3(0,.14,0),.92));}
  return r;}
vec2 mapa(vec3 p){return uQ==2?bicho(p):luchador(p);}

vec3 nor(vec3 p){vec2 e=vec2(.0016,-.0016);return normalize(e.xyy*mapa(p+e.xyy).x+e.yyx*mapa(p+e.yyx).x+e.yxy*mapa(p+e.yxy).x+e.xxx*mapa(p+e.xxx).x);}
float sombra(vec3 p,vec3 l){float t=.06;for(int i=0;i<90;i++){float d=mapa(p+l*t).x;if(d<.002)return 0.;t+=clamp(d*.7,.008,.16);if(t>4.5)break;}return 1.;}
float dig(vec2 p,int n){ // siete segmentos
  float s=1e3;vec2 a=vec2(-.09,.17),b=vec2(.09,.17),c=vec2(-.09,0.),d=vec2(.09,0.),e=vec2(-.09,-.17),f=vec2(.09,-.17);
  s=min(s,seg(p,a,b));s=min(s,seg(p,e,f));if(n==5){s=min(s,min(seg(p,a,c),min(seg(p,c,d),seg(p,d,f))));}else{s=min(s,min(seg(p,a,e),seg(p,b,f)));}return s-.036;}

int pinta(vec3 p,int id){ // colores por zona, pintados sobre la forma
  if(uQ==2){ if(id==25){vec2 s=(p.xy-vec2(0,-1.66))/.78;float d=min(dig(s-vec2(-.34,0),5),min(dig(s,0),dig(s-vec2(.34,0),0)));if(d<0.)return 26;}
    if(id==20&&p.y<-.9){if(abs(p.x)<.0)return 21;}
    if(id==23){vec2 e=vec2(abs(p.x)-.40,p.y-.02);if(max(abs(e.x+.05),abs(e.y+.02))<.062)return 5;}
    return id;}
  vec3 h=cab(p);vec2 q=vec2(abs(h.x),h.y);
  if(id==4){vec2 e=vec2(h.x-sign(h.x)*.262,h.y-.16)-vec2(uPose==1?-.02:.02,-.035)+vec2(sign(h.x)*.075,0.);vec2 a=abs(e);if(length(max(a-.030,0.))<.045)return 5;return 4;}
  if(id==1&&h.y>-1.25&&h.z>-.05){
    vec2 m=h.xy-vec2(0,-.56); // boca
    float ab=length(vec2(max(abs(m.x)-.20,0.),m.y))-.185;
    // sonrisa ladeada con dientes
    vec2 g=m-vec2(.03,-.03); g.y-=.10*g.x+.55*g.x*g.x; float so=max(abs(g.y)-.062*(1.-pow(abs(g.x)/.27,3.)),abs(g.x)-.27);
    if(so<0.)return (abs(g.y)<.008||abs(fract(g.x/.108+.5)-.5)*.108>.0488)?8:7;
    if(so<.018)return 8;
    if(ab<0.)return 3; float no=length((h.xy-vec2(0,-.19))*vec2(1.,1.))-.215;
    bool v=ab<.085||no<0.;
    float oj=length(q-vec2(.262,.16))-.385;
    if(uMot==0){ v=v||oj<-.02||tri(q,vec2(.40,.42),vec2(.56,.02),vec2(.84,.60))<.0||tri(q,vec2(.50,.07),vec2(.50,-.14),vec2(.88,.04))<0.;
      vec2 k=q-vec2(0,.14); v=v||segT(k,vec2(0,.52),vec2(0,.94),.052,.022)<0.||segT(k,vec2(.05,.52),vec2(.215,.86),.046,.022)<0.||segT(k,vec2(.09,.50),vec2(.375,.70),.042,.020)<0.||length(k-vec2(0,.97))<.068||length(k-vec2(.235,.895))<.062||length(k-vec2(.410,.725))<.058; }
    else if(uMot==1){ v=v||hexaP((q-vec2(.262,.16))*vec2(.95,1.),.365)<0.||tri(q,vec2(.52,.40),vec2(.60,-.08),vec2(.93,.30))<0.;
      vec2 c=q-vec2(0,.86);v=v||abs(hexa(c,.205))<.040||hexa(c,.082)<0.; }
    else { float a=atan(q.y-.16,q.x-.262);v=v||length(q-vec2(.262,.16))<.375+.045*abs(cos(a*4.));
      vec2 c=q-vec2(0,.86);float an=atan(c.y,c.x),rr=length(c);v=v||(rr<.165+.060*abs(cos(an*3.))&&rr>.075); }
    if(v)return 2; }
  if(id==10){float k=hexaP(p.xy-vec2(0,-3.18),.36);if(k>-.085||(k<-.13&&k>-.19))return 10;if(k>-.13)return 14;return k<-.19?14:10;}
  if(id==6){ // traje: emblema en el pecho, tirantes
    vec2 c=p.xy-vec2(0,-2.12); if(uPose!=1&&p.z>0.){float k=hexaP(c,.30);if(k<0.&&k>-.075)return 2;if(k<=-.075&&k>-.14)return 1;if(k<=-.14)return 2;}
    float ve=abs(abs(p.x)-.62+.16*(p.y+2.1))-.075; if(p.y>-2.95&&ve<0.&&uPose!=1)return 2; if(uPose==1&&abs(abs(p.x)-.50+.10*(p.y+1.6)-.5*max(0.,p.y+1.95))<.06&&p.z>0.)return 2; }
  return id;}
vec3 col(int i){
  if(i==1||i==9)return uBase; if(i==2)return uTrim; if(i==3||i==13)return vec3(.890,.600,.400); if(i==4)return vec3(1.,.985,.94); if(i==5||i==8)return vec3(.10,.06,.14);
  if(i==6)return uSuit; if(i==7)return vec3(1.,.97,.88); if(i==10)return vec3(.99,.76,.22); if(i==14)return uBase; if(i==11)return vec3(.83,.53,.345); if(i==12)return mix(uBase*.55,vec3(.16,.06,.22),.25);
  if(i==20)return vec3(.44,.63,.62); if(i==21)return vec3(.27,.36,.43); if(i==22)return vec3(.13,.10,.19); if(i==23)return vec3(1.,.88,.36); if(i==24)return vec3(.90,.33,.24); if(i==25)return vec3(.10,.13,.14); if(i==26)return vec3(1.,.36,.26); return vec3(1.,0.,1.);}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y*uZoom+uPan;
  vec3 ro=vec3(uPan.x,uPan.y-.5,15.); vec3 rd=normalize(vec3(uv,0.)-ro);
  float t=11.;vec2 m;bool hit=false;
  for(int i=0;i<420;i++){m=mapa(ro+rd*t);if(m.x<.0003){hit=true;break;}t+=m.x*.55;if(t>21.)break;}
  if(!hit){oC=vec4(0);oA=vec4(0,99.,0,0);return;}
  vec3 p=ro+rd*t,n=nor(p);int id=pinta(p,int(m.y+.5));
  vec3 L=normalize(vec3(-.55,.72,.80)); float dif=dot(n,L); float s=(dif>.16?1.:0.)*sombra(p+n*.045,L);
  vec3 c=col(id); vec3 sh=c*vec3(.66,.58,.78); 
  if(id==26||id==23)sh=c*.92; if(id==5||id==8)sh=c; if(id==4||id==7)sh=vec3(.80,.77,.88); if(id==22)sh=c*.8;
  vec3 k=mix(sh,c,s);
  // brillo duro en tela y metal
  float sp=dot(n,normalize(L+normalize(vec3(0,0,1)))); float lim=(id==20||id==10)?.975:.988;
  if(s>.5&&sp>lim&&(id==1||id==20||id==24||id==10))k=mix(c,vec3(1),id==20||id==10?.55:.30);
  float rim=dot(n,normalize(vec3(.95,.10,-.25))); if(rim>.72&&s<.5&&(id==20||id==21||id==1||id==3||id==6||id==9))k=mix(c,uQ==2?vec3(1.,.55,.75):vec3(1.,.75,.55),.35);
  oC=vec4(k,1.); oA=vec4(float(id)+(uQ!=2&&id==7?0.:0.),t,n.x,n.y);
}
