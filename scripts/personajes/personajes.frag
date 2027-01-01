#version 300 es
precision highp float; precision highp int;
uniform vec2 uRes; uniform int uQ; uniform vec3 uBase,uTrim,uSuit; uniform int uMot,uPose,uSolo,uCuerpo,uTrenza; uniform vec3 uPiel; uniform float uYaw,uZoom; uniform vec2 uPan;
// uCuerpo: 0 fuerte, 1 ágil, 2 robusto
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
  float fi=uCuerpo==1?.055:0.; float d=cap(h,vec3(0,-.40,0),vec3(0,.66,-.04),.64-fi,.615-fi*.6);
  d=smin(d,ell(h-vec3(0,-.72,.10),uCuerpo==1?vec3(.49,.41,.54):uCuerpo==2?vec3(.69,.47,.63):vec3(.60,.42,.58)),.22);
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
  bool A=uCuerpo==1,G=uCuerpo==2; float cu=cap(p,vec3(0,-.80,-.06),vec3(0,-1.60,-.10),A?.33:G?.46:.40,A?.38:G?.54:.46);
  float t,rc; // rc: radio del cinturón
  if(A){ t=cap(q,vec3(.24,-1.92,-.05),vec3(.62,-1.88,-.05),.42,.36); t=smin(t,ell(p-vec3(0,-2.14,.02),vec3(.80,.66,.56)),.22);
    t=smin(t,cap(p,vec3(0,-2.4,.0),vec3(0,-3.05,.0),.56,.50),.30); t=smin(t,ell(p-vec3(0,-3.55,.0),vec3(.80,.56,.62)),.25);
    t=smin(t,cap(q,vec3(.15,-1.45,-.12),vec3(.62,-1.66,-.1),.22,.19),.2); rc=.60; }
  else if(G){ t=cap(q,vec3(.34,-1.95,-.05),vec3(.86,-1.94,-.05),.54,.48); t=smin(t,ell(p-vec3(0,-2.72,.12),vec3(1.16,1.08,.98)),.35);
    t=smin(t,cap(q,vec3(.20,-1.45,-.12),vec3(.88,-1.68,-.1),.30,.26),.2); rc=1.06; }
  else { t=cap(q,vec3(.30,-1.95,-.05),vec3(.78,-1.92,-.05),.52,.46); t=smin(t,ell(p-vec3(0,-2.25,.0),vec3(1.02,.78,.64)),.25);
    t=smin(t,cap(p,vec3(0,-2.6,.0),vec3(0,-3.5,.0),.72,.58),.35); t=smin(t,cap(q,vec3(.18,-1.45,-.12),vec3(.80,-1.66,-.1),.26,.24),.2); rc=.66; }
  vec2 r=vec2(t,6.); r=U(r,vec2(cu,1.));
  vec3 z=p-vec3(0,0,G?.10:0.); float ci=max(abs(length(z.xz*vec2(.92,1.))-rc)-.05,abs(p.y+3.18)-.17); r=U(r,vec2(ci,2.));
  vec3 b=p-vec3(0,-3.18,rc+(G?.14:.04));float he=max(hexaP(b.xy,.36),abs(b.z)-.07);r=U(r,vec2(he-.02,10.));
  return r;}
vec2 brazo(vec3 p,vec3 s,vec3 c,vec3 m){
  float g=uCuerpo==1?.72:uCuerpo==2?1.10:1.;
  float a=cap(p,s,c,.34*g,.25*g); a=smin(a,ell(p-s-vec3(0,.02,0),vec3(.42,.42,.40)*g),.12);
  a=smin(a,cap(p,mix(s,c,.35),mix(s,c,.75),.30*g,.27*g),.1);
  float f=cap(p,c,mix(c,m,.45),.25*g,.31*g); f=smin(f,cap(p,mix(c,m,.40),m,.31*g,.19*mix(1.,g,.6)),.08);
  vec2 r=vec2(smin(a,f,.08),3.);
  vec3 dir=normalize(m-c); vec3 w=p-mix(c,m,.80); float al=dot(w,dir);float mu=max(length(w-dir*al)-.285*mix(1.,g,.75),abs(al)-.15)-.02;
  return U(r,vec2(mu,2.));}
vec2 mano(vec3 p,vec3 m,vec3 dir){ // y local = dir
  float e=uCuerpo==1?.98:1.18,giro=0.;
  vec3 y=normalize(dir),x=normalize(cross(y,vec3(sin(giro),0.,cos(giro)))),z=cross(x,y); vec3 l=p-m-y*.205*e; l=vec3(dot(l,x),dot(l,y),dot(l,z))/e;
  vec2 r=vec2(puno(l),3.);r=U(r,vec2(pulgar(l),13.));r.x*=e;return r;}
vec2 capa(vec3 p){ // capa que cae por atrás y vuela a un lado
  vec3 q=p; float y=-(p.y+1.55); if(y<-.5) return vec2(1e2,9.);
  float an=atan(p.x,-p.z-.05); float vu=.10*y*y;
  float R=(uCuerpo==1?.80:1.02)+.34*y+.07*sin(an*7.+y*1.5)*smoothstep(.1,1.2,y); vec3 c=p-vec3(-vu*.6,0,-.30-.10*y);
  float rr=length(c.xz*vec2(1.,1.25)); float d=abs(rr-R)-.035; float a=atan(abs(c.x),-c.z);
  d=max(d,(a-1.62)*rr*.8); d=max(d,-y-.05); return vec2(d*.6,c.z*0.+(rr<R?12.:9.));}
vec2 trenza(vec3 p){ // sale de la máscara junto al cuello y cae por el frente, del lado que da a cámara
  float l=uPose==1?1.:-1.,fr=uCuerpo==2?.30:uCuerpo==1?-.02:.06; vec3 q=vec3(p.x*l,p.yz);
  vec3 a=vec3(.50,-.72,-.22),b=vec3(.74,-1.42,.66+fr),c=vec3(.50,uPose==1?-2.16:-2.50,.70+fr); vec2 r=vec2(1e2,15.);
  for(int i=0;i<10;i++){ float k=float(i)/9.; vec3 o=mix(mix(a,b,k),mix(b,c,k),k),d=normalize(mix(b-a,c-b,k)); float e=mix(.245,.180,k),s=i%2==0?1.:-1.;
    vec3 w=p*vec3(l,1.,1.)-o; w.xy*=rot(s*.42); r.x=smin(r.x,ell(w,vec3(e*1.02,e*.86,e*.92)),.018); }
  vec3 f=c+vec3(-.01,-.20,0.); r=U(r,vec2(ell(q-f,vec3(.155,.075,.15)),16.)); r=U(r,vec2(cap(q,f+vec3(0,-.10,0),f+vec3(-.03,-.30,.0),.125,.035),15.)); return r;}
vec2 luchador(vec3 p){
  if(uSolo==1){vec2 k=cabeza(p);float cu=cap(p,vec3(0,-.80,-.06),vec3(0,-1.60,-.10),.40,.46);k=U(k,vec2(max(cu,-(p.y+1.42)),1.));return k;}
  vec2 r=U(cabeza(p),cuerpo(p)); r=U(r,capaCuello(p)); r=U(r,capa(p)); if(uTrenza==1)r=U(r,trenza(p));
  bool A=uCuerpo==1,G=uCuerpo==2; float X=A?.94:G?1.28:1.18;
  if(uPose==1){ // brazos cruzados
    vec3 c1=A?vec3(-1.04,-2.64,.38):G?vec3(-1.46,-2.72,.66):vec3(-1.22,-2.72,.42), m1=A?vec3(.26,-2.46,.80):G?vec3(.28,-2.52,1.36):vec3(.30,-2.50,.90);
    vec3 c2=A?vec3(1.04,-2.70,.36):G?vec3(1.46,-2.80,.62):vec3(1.22,-2.78,.40), m2=A?vec3(-.36,-2.64,.66):G?vec3(-.46,-2.78,1.18):vec3(-.42,-2.72,.74);
    r=U(r,brazo(p,vec3(X,-1.98,0.),c2,m2)); r=U(r,brazo(p,vec3(-X,-1.98,0.),c1,m1)); r=U(r,mano(p,m1,vec3(1.,.10,-.05)));
  } else { // puño arriba y mano en la cintura
    vec3 c1=A?vec3(-1.72,-1.80,.20):G?vec3(-2.04,-1.80,.24):vec3(-1.98,-1.78,.22), m1=A?vec3(-1.74,-.90,.36):G?vec3(-1.94,-.82,.42):vec3(-1.92,-.82,.40);
    vec3 c2=A?vec3(1.62,-2.58,-.02):G?vec3(2.10,-2.62,.10):vec3(1.86,-2.66,-.02), m2=A?vec3(.88,-2.98,.40):G?vec3(1.36,-3.02,.62):vec3(1.02,-3.06,.46);
    r=U(r,brazo(p,vec3(-X+.02,-1.86,0.),c1,m1)); r=U(r,mano(p,m1,vec3(.04,1.,.05)));
    r=U(r,brazo(p,vec3(X,-1.98,0.),c2,m2)); r=U(r,mano(p,m2,vec3(-.85,-.30,.10)));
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
// ---------- Sonidero: robot DJ (uQ 3) y torre de bocinas (uQ 4) ----------
// ids: 30 casco 31 pantalla 33 hoja 34 punta 35 audífono 36 cojín 37 cono 38 aro 39/47 guante 40 micrófono
//      41 consola 42 tablero 43 disco 44 etiqueta 45 perilla 46 verde 48 amarillo 49 rojo 50 bafle 51 esquinero
float cilZ(vec3 p,float r,float h,float e){vec2 d=vec2(length(p.xy)-r+e,abs(p.z)-h+e);return length(max(d,0.))+min(max(d.x,d.y),0.)-e;}
vec2 sonidero(vec3 p){
  vec3 q=vec3(abs(p.x),p.yz); float t;
  vec2 r=vec2(box(p,vec3(1.04,.76,.62),.36),30.);
  r=U(r,vec2(box(p-vec3(0,-.02,.44),vec3(.86,.55,.26),.24),31.));
  vec3 e=q-vec3(.37,.11,.60); float o=length(e)-.285; r=U(r,vec2(o,4.)); r=U(r,vec2(max(length(e)-.315,-(e.y-.035+.10*e.x)),30.));
  // penacho de agave: dos filas de pencas
  for(int f=0;f<2;f++) for(int i=-3;i<=3;i++){ float k=float(i)+(f==1?.5:0.); if(k>3.) continue; float a=k*.33; vec3 l=p-vec3(sin(a)*.62,.52+.10*cos(a),f==1?-.26:.02); l.xy*=rot(a*1.12);
    float L=(f==1?1.34:1.10)-.07*abs(k); float d=cap(l*vec3(1.,1.,1.9),vec3(0),vec3(0,L*.45,0),.17,.215); d=min(d,cap(l*vec3(1.,1.,1.9),vec3(0,L*.45,0),vec3(0,L,0),.215,.012)); r=U(r,vec2(d*.52,l.y>L*.80?34.:33.)); }
  // audífonos
  float ba=max(abs(length(vec2(p.x*.80,p.y))-.90)-.055,abs(p.z-.10)-.13); ba=max(ba,-p.y); r=U(r,vec2(ba,35.));
  vec3 au=q-vec3(1.16,-.04,.06); r=U(r,vec2(cilZ(au.zyx+vec3(0,0,.10),.40,.10,.06),36.)); r=U(r,vec2(cilZ(au.zyx-vec3(0,0,.06),.47,.12,.07),35.));
  // cuello, torso, cadena con medalla
  float cu=length(vec2(length(p.xz),0.))-.30-.025*sin(p.y*44.); cu=max(cu,abs(p.y+1.)-.34); r=U(r,vec2(cu*.6,21.));
  float to=ell(p-vec3(0,-2.15,-.10),vec3(1.24,1.02,.82)); to=smin(to,length(q-vec3(1.10,-1.62,-.02))-.40,.2); r=U(r,vec2(to,30.));
  float ca=tubo(q,vec3(.46,-1.22,.42),vec3(.50,-1.58,.84),vec3(.02,-1.70,.88),.050,t); r=U(r,vec2(ca,16.));
  vec3 me=p-vec3(0,-1.86,.88); r=U(r,vec2(max(hexaP(me.xy,.24),abs(me.z)-.06)-.02,10.));
  // brazo del micrófono
  float d=tubo(p,vec3(-1.30,-1.68,.10),vec3(-2.45,-2.35,.75),vec3(-1.12,-1.22,1.12),.165,t); d-=.022*smoothstep(-.2,.5,sin(t*50.)); r=U(r,vec2(d*.9,21.));
  vec3 m0=vec3(-1.06,-1.10,1.16); vec3 dm=normalize(vec3(.42,.70,.10));
  r=U(r,vec2(cap(p,m0-dm*.30,m0+dm*.62,.085,.115),40.)); r=U(r,vec2(length(p-m0-dm*.78)-.215,36.)); r=U(r,vec2(max(abs(length(p-m0-dm*.78)-.205)-.03,abs(dot(p-m0-dm*.78,dm))-.045),38.));
  vec2 g=mano(p,m0-vec3(.06,.22,-.10),vec3(.10,1.,.12)); g.y=g.y==3.?39.:47.; r=U(r,g);
  // brazo arriba señalando
  d=tubo(p,vec3(1.30,-1.68,.10),vec3(2.70,-2.00,.15),vec3(2.06,-.72,.42),.165,t); d-=.022*smoothstep(-.2,.5,sin(t*50.)); r=U(r,vec2(d*.9,21.));
  vec3 mb=vec3(2.06,-.66,.44); g=mano(p,mb,vec3(-.05,1.,.05)); g.y=g.y==3.?39.:47.; r=U(r,g); r=U(r,vec2(cap(p,mb+vec3(-.17,.36,.10),mb+vec3(-.24,.98,.10),.118,.108),39.));
  r=U(r,vec2(cilZ((p-vec3(2.055,-.70,.43)).xzy,.245,.10,.05),38.)); r=U(r,vec2(cilZ((p-vec3(-1.13,-1.33,1.10)).xzy,.245,.09,.05),38.));
  // consola
  r=U(r,vec2(box(p-vec3(0,-3.16,1.05),vec3(2.72,.56,.50),.09),41.));
  vec3 c=p-vec3(0,-2.50,1.02); c.yz*=rot(-.72); // tablero inclinado hacia el público
  r=U(r,vec2(box(c,vec3(2.78,.07,.56),.06),42.)); vec3 k=vec3(abs(c.x)-1.72,c.y-.10,c.z);
  r=U(r,vec2(cilZ(k.xzy,.50,.045,.02),43.)); r=U(r,vec2(cilZ(k.xzy-vec3(0,0,.05),.17,.02,.01),44.));
  vec3 w=vec3(abs(abs(c.x)-.42)-.20,c.y-.12,abs(c.z+.02)-.22); r=U(r,vec2(cilZ(w.xzy,.095,.07,.03),45.));
  return r;}
vec2 bafle(vec3 p){
  p.xz*=rot(.34); float i=clamp(floor(p.y/1.74+.5),-1.,1.); vec3 l=p-vec3(0,i*1.74,0); vec2 r=vec2(box(l,vec3(1.02,.85,.62),.10),50.);
  vec3 q=vec3(abs(l.x),abs(l.y),l.z); r=U(r,vec2(box(q-vec3(.92,.75,.56),vec3(.14,.14,.12),.05),51.));
  if(i<.5){ vec3 z=l-vec3(0,0,.62); float co=cilZ(z,.66,.08,.03); co=max(co,-(length(z-vec3(0,0,.42))-.60)); r=U(r,vec2(co,length(z.xy)>.545?38.:37.)); r=U(r,vec2(ell(z-vec3(0,0,-.10),vec3(.21,.21,.16)),48.)); }
  else { vec3 z=vec3(abs(l.x)-.46,l.y-.02,l.z-.62); float co=max(hexaP(z.xy,.36),abs(z.z)-.07)-.02; co=max(co,-(length(z-vec3(0,0,.28))-.34)); r=U(r,vec2(co,hexaP(z.xy,.27)>0.?38.:37.)); r=U(r,vec2(length(z-vec3(0,0,-.02))-.10,48.)); }
  return r;}
// ---------- Rótulo: pulpo taquero (uQ 5) ----------
// ids: 60 piel 61 párpado 62 taza 63 gorro 64 franja 65 paliacate 66 mandil 67 carne 68 piña 69 hoja 70 metal 71 mango
//      72 tortilla 73 plato 74 tapa de laptop 75 salsa 76 boquilla 77 mostrador 78 parrilla 80 ventosa 81 cilantro 82 cebolla
//      90 y más: pintado, sin contorno
vec3 curva(vec3 a,vec3 b,vec3 c,vec3 d,vec3 e,float u,out vec3 T){ // tres béziers cuadráticas encadenadas
  vec3 m=mix(b,c,.5),n=mix(c,d,.5),A=a,B=b,C=m; float t=u*3.; if(t>2.){A=n;B=d;C=e;t-=2.;} else if(t>1.){A=m;B=c;C=n;t-=1.;}
  T=normalize(mix(B-A,C-B,t)+1e-5); return mix(mix(A,B,t),mix(B,C,t),t);}
vec2 tentaculo(vec3 p,vec3 a,vec3 b,vec3 c,vec3 d,vec3 e,float r0,float r1,float lado,float N,inout float piel){
  vec3 lo=min(min(min(a,b),min(c,d)),e),hi=max(max(max(a,b),max(c,d)),e); float caja=length(max(max(lo-p,p-hi),0.))-r0;
  if(caja>.4){piel=min(piel,caja-.15);return vec2(1e2,80.);}
  float D=1e3,u=0.;vec3 T,pr=a; for(int i=1;i<=30;i++){float k=float(i)/30.;vec3 q=curva(a,b,c,d,e,k,T);vec3 pa=p-pr,ba=q-pr;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.),v=(float(i)-1.+h)/30.,g=length(pa-ba*h)-mix(r0,r1,v);if(g<D){D=g;u=v;}pr=q;}
  piel=smin(piel,D,mix(.24,.012,smoothstep(.0,.30,u)));
  float k=clamp(floor(u*N+.5),ceil(N*.32),N-1.)/N; vec3 o=curva(a,b,c,d,e,k,T); float R=mix(r0,r1,k);
  vec3 s=normalize(normalize(cross(T,vec3(0,0,1)))*lado*.80+vec3(0,0,.60)),l=p-o-s*R*.93; float al=dot(l,s),pe=length(l-al*s),rs=R*.50;
  return vec2((length(vec2(max(pe-rs*.6,0.),al))-rs*.42)*.8,pe<rs*.46?93.:80.);}
float enrosca(vec3 p,vec3 c,vec3 eje,float R,float r){ // punta enrollada en un mango
  float d=1e3; for(int i=0;i<2;i++){vec3 l=p-c-eje*(float(i)*1.75-.85)*r;float al=dot(l,eje);d=min(d,length(vec2(length(l-al*eje)-R,al))-r*(i==0?1.:.86));} return d;}
vec2 taco(vec3 p,float s){ // tortilla doblada, abierta hacia arriba
  p/=s; vec2 r=vec2(1e2,72.); vec3 q=vec3(p.x,p.y+.20,abs(p.z)); q.yz*=rot(-.34);
  float t=max(length(q.xy)-.52,-q.y-.02); r=U(r,vec2(max(t,abs(q.z)-.028)-.022,72.));
  float ca=1e3; for(int i=0;i<5;i++){float k=float(i)-2.;ca=min(ca,ell(p-vec3(k*.17,.27-.035*k*k,.02*sin(k*5.)),vec3(.125,.115,.13)));} r=U(r,vec2(ca,67.));
  for(int i=0;i<4;i++){float k=float(i)-1.5;r=U(r,vec2(length(p-vec3(k*.20+.03,.375-.04*k*k,.07*cos(k*4.)))-.052,i%2==0?81.:82.));}
  r.x*=s*.8; return r;}
vec2 pulpo(vec3 p){
  vec3 q=vec3(abs(p.x),p.yz);
  // cabeza y cuerpo
  float c=ell(p-vec3(0,.46,-.12),vec3(1.12,1.14,.96)); c=smin(c,ell(p-vec3(0,-.40,.06),vec3(.90,.66,.82)),.40);
  c=smin(c,cap(p,vec3(0,-.95,-.05),vec3(0,-2.6,.0),.58,.74),.22);
  vec2 r=vec2(1e2,80.);
  // ocho brazos
  r=U(r,tentaculo(p,vec3(-.42,-1.15,-.35),vec3(-1.55,-1.55,-.45),vec3(-1.98,-.45,-.25),vec3(-1.98,.50,.05),vec3(-1.58,.66,.34),.25,.10,-1.,17.,c));
  r=U(r,tentaculo(p,vec3(-.50,-1.50,-.05),vec3(-1.20,-2.20,.25),vec3(-1.75,-2.05,.75),vec3(-2.05,-1.45,1.00),vec3(-1.92,-.88,1.05),.26,.11,-1.,16.,c));
  r=U(r,tentaculo(p,vec3(-.50,-1.95,.20),vec3(-1.00,-2.75,.70),vec3(-1.75,-2.35,1.30),vec3(-2.35,-2.10,1.55),vec3(-2.35,-2.45,1.75),.26,.10,1.,15.,c));
  r=U(r,tentaculo(p,vec3(-.34,-2.15,.40),vec3(-.60,-2.60,1.05),vec3(-1.45,-2.72,1.70),vec3(-1.50,-1.62,1.85),vec3(-.78,-1.98,1.85),.25,.085,1.,10.,c));
  r=U(r,tentaculo(p,vec3(.42,-1.15,-.35),vec3(1.55,-1.55,-.45),vec3(1.98,-.45,-.25),vec3(2.20,.35,.05),vec3(1.96,.74,.14),.25,.11,1.,17.,c));
  r=U(r,tentaculo(p,vec3(.50,-1.50,-.05),vec3(1.40,-2.05,.10),vec3(2.30,-1.95,.40),vec3(2.98,-1.55,.65),vec3(2.80,-.90,.75),.26,.12,1.,17.,c));
  r=U(r,tentaculo(p,vec3(.50,-1.95,.20),vec3(1.00,-2.45,.45),vec3(1.45,-1.60,.70),vec3(2.00,-1.20,.72),vec3(2.10,-1.75,.70),.26,.10,-1.,16.,c));
  r=U(r,tentaculo(p,vec3(.34,-2.15,.40),vec3(.55,-2.60,1.05),vec3(1.28,-2.74,1.75),vec3(1.34,-1.72,1.90),vec3(.66,-2.04,1.90),.25,.085,-1.,10.,c));
  r=U(r,vec2(c,60.));
  // ojos, párpados, gorro
  float la=sign(p.x); vec3 e=q-vec3(.40,.06,.70); r=U(r,vec2(length(e)-.345,4.)); r=U(r,vec2(max(length(e)-.378,-(e.y-(la<0.?.235:.165)-.16*e.x*la)),61.));
  vec3 g=p-vec3(.10,1.56,-.10); g.xy*=rot(.13); float ga=length(g.xz*vec2(1.,1.30)); float go=max(ga-.70-.12*g.y,abs(g.y)-.30); go=max(go,-max(ga-.60-.12*g.y,-(g.y-.12)));
  r=U(r,vec2(go*.8-.03,63.)); r=U(r,vec2(box(g-vec3(0,.16,0),vec3(.56,.26,.05),.05),63.));
  // paliacate y mandil
  float pa=length(vec2(length(p.xz-vec2(0,-.04))-.64,(p.y+1.04)*.8))-.13; r=U(r,vec2(pa*.9,65.));
  float pz=max(tri(p.xy,vec2(-.52,-1.04),vec2(.52,-1.04),vec2(.02,-1.66)),abs(p.z-.63+.26*(p.y+1.04))-.05)-.03; r=U(r,vec2(pz,65.));
  float ma=max(c-.05,max(abs(p.x)-.52,-(p.z-.1))); ma=max(ma,p.y+1.30); r=U(r,vec2(ma,66.));
  // trompo: carne en capas, piña, varilla y parrilla
  vec3 t=p-vec3(-2.98,0,-.05); float an=atan(t.x,t.z); float perf=.40+.34*smoothstep(-2.1,-.2,t.y)-.20*smoothstep(.10,.60,t.y); float ca=max(length(t.xz)-perf-.035*sin(t.y*25.+.9*sin(an*3.)),abs(t.y+.78)-1.34);
  r=U(r,vec2(ca*.6-.02,67.)); r=U(r,vec2(ell(t-vec3(0,.96,0),vec3(.41,.47,.41)),68.));
  for(int i=-2;i<=2;i++){float k=float(i);vec3 l=t-vec3(k*.07,1.34,.02*k);l.xy*=rot(k*.44);r=U(r,vec2(cap(l*vec3(1.,1.,1.6),vec3(0),vec3(0,.62-.05*k*k,0),.13,.01)*.6,69.));}
  r=U(r,vec2(cilZ((t-vec3(0,-2.28,0)).xzy,.80,.06,.04),70.)); r=U(r,vec2(cap(t,vec3(0,-2.6,0),vec3(0,-2.1,0),.12,.10),70.));
  // cuchillo y rebanadas que caen
  vec3 h=vec3(-1.92,-.80,1.05),dk=normalize(vec3(-.74,.67,-.06)); vec3 x=p-h; float al=dot(x,dk); vec3 nz=vec3(0,0,1),lt=normalize(cross(dk,nz)); float w=dot(x,lt),zz=dot(x,cross(lt,dk));
  r=U(r,vec2(cap(p,h-dk*.34,h+dk*.26,.085,.075),71.)); float bl=max(abs(al-.95)-.68,abs(w-.03)-.155); bl=max(bl,(al-1.25)*.55+(-w)*.9-.11); r=U(r,vec2(max(bl,abs(zz)-.022)-.012,70.));
  r=U(r,vec2(enrosca(p,h-dk*.02,dk,.15,.115),60.));
  // rebanada de piña en el aire
  vec3 pi=p-vec3(-1.74,1.83,.42); pi.xy*=rot(.5); r=U(r,vec2(max(tri(pi.xy,vec2(-.23,.14),vec2(.23,.14),vec2(0,-.24)),abs(pi.z)-.06)-.035,68.));
  // taco en alto
  vec3 tt=p-vec3(-1.56,1.00,.42); tt.yz*=rot(-.42); tt.xy*=rot(-.16); r=U(r,taco(tt,1.02));
  // salsa
  vec3 s=p-vec3(1.80,1.12,.36); s.xy*=rot(.30); r=U(r,vec2(cilZ((s-vec3(0,.02,0)).xzy,.27,.47,.08),75.)); r=U(r,vec2(cap(s,vec3(0,.48,0),vec3(0,.92,0),.17,.035),76.)); r=U(r,vec2(enrosca(p,vec3(1.70,.80,.36),normalize(vec3(-.30,.955,0)),.31,.095),60.));
  // plato con tres tacos
  vec3 pl=p-vec3(2.76,-.70,.85); r=U(r,vec2(max(length(pl.xz)-.74+.25*(.1-pl.y),abs(pl.y)-.05)-.03,73.)); for(int i=-1;i<=1;i++){vec3 l=pl-vec3(float(i)*.41+.05,.25,-.02-.08*float(i));l.yz*=rot(-.20);l.xz*=rot(.62);r=U(r,taco(l,.62));}
  // laptop
  vec3 lp=p-vec3(2.08,-2.02,1.15); lp.xz*=rot(-.16); vec3 lt2=lp; lt2.yz*=rot(.16); r=U(r,vec2(box(lt2,vec3(.78,.50,.045),.05),74.));
  // mostrador
  r=U(r,vec2(box(p-vec3(0,-2.74,.75),vec3(6.,.18,1.45),.05),77.));
  return r;}
// ---------- Vapor: Minerva androide (uQ 6); sus colores están en colMinerva ----------
// ids: 60 piel 61 armadura 62 oro 63 penacho 64 capa 65 párpado 66 junta 67 vara 68 neón 69 escudo 70 lechuza 71 aro de ojo
//      72 pico 73 piedra 74 agua 75 chorro 76 vochito 77 cristal 78 base 79 oscuro; 90 y más: pintado, sin contorno
vec3 cabM(vec3 p){vec3 q=p-vec3(0,-.7,0);q.xz*=rot(.36);q.xy*=rot(.05);return q+vec3(0,-.7,0);}
float cilY(vec3 p,float r,float h,float e){return cilZ(p.xzy,r,h,e);}
vec2 lechuza(vec3 p){
  vec3 q=vec3(abs(p.x),p.yz); float d=ell(p,vec3(.36,.43,.32)); d=smin(d,cap(q,vec3(.16,.26,.04),vec3(.30,.56,.0),.13,.02),.08);
  vec2 r=vec2(d,70.); r=U(r,vec2(ell(q-vec3(.34,-.08,-.02),vec3(.11,.30,.22)),61.));
  r=U(r,vec2(cilZ(q-vec3(.155,.13,.27),.168,.06,.03),71.)); r=U(r,vec2(cap(p,vec3(0,.03,.34),vec3(0,-.08,.40),.055,.012),72.));
  r=U(r,vec2(cap(q,vec3(.13,-.42,.12),vec3(.13,-.44,.24),.055,.05),72.)); return r;}
vec2 vochito(vec3 p,float s){
  p/=s; vec3 q=vec3(p.x,p.y,abs(p.z)); float d=ell(p-vec3(0,0,0),vec3(.98,.34,.46)); d=smin(d,ell(p-vec3(.06,.30,0),vec3(.56,.40,.38)),.16); d=max(d,-(p.y+.20));
  vec2 r=vec2(d,76.); float sal=min(length((q-vec3(-.60,-.10,.36))*vec3(1.,1.,1.3))-.27,length((q-vec3(.62,-.10,.36))*vec3(1.,1.,1.3))-.27); sal=max(sal,-(p.y+.16)); r=U(r,vec2(sal,61.));
  r=U(r,vec2(cilY(q-vec3(-.60,-.27,.34),.20,.07,.03),68.)); r=U(r,vec2(cilY(q-vec3(.62,-.27,.34),.20,.07,.03),68.));
  r=U(r,vec2(length(q-vec3(-.90,.05,.25))-.105,71.)); r.x*=s*.8; return r;}
vec2 minerva(vec3 p){
  vec3 h=cabM(p),q=vec3(abs(h.x),h.yz),w=vec3(abs(p.x),p.yz); float t;
  // cara
  float c=ell(h-vec3(0,.20,0),vec3(.80,.86,.78)); c=smin(c,ell(h-vec3(0,-.44,.18),vec3(.48,.40,.50)),.28);
  vec2 r=vec2(c,60.);
  r=U(r,vec2(smin(ell(h-vec3(0,-.21,.80),vec3(.085,.075,.13)),cap(h,vec3(0,.02,.70),vec3(0,-.16,.80),.035,.055),.05),80.));
  vec3 e=q-vec3(.315,.07,.55); r=U(r,vec2(length(e)-.285,4.)); r=U(r,vec2(max(length(e)-.315,-(e.y-.155+.20*e.x)),65.));
  r=U(r,vec2(cap(q,vec3(.555,.235,.70),vec3(.76,.40,.56),.030,.008),79.));
  // casco ático: cúpula, carrilleras, frontón, discos y penacho
  vec3 k=h-vec3(0,.42,-.08); float cu=ell(k,vec3(1.03,1.02,1.03)),ca=max(cu,-(cu+.09));
  float ab=max(max(h.y-.47,q.x-.66-.20*max(0.,-h.y-.05)),-h.z); ca=max(ca,-ab); ca=max(ca,-(h.y+.46+.30*smoothstep(.1,-.6,h.z)-.55*max(0.,.80-q.x)*step(0.,h.z)));
  r=U(r,vec2(ca*.8,ab<.085?62.:61.));
  r=U(r,vec2(max(max(cu-.085,tri(h.xy,vec2(-.70,.45),vec2(.70,.45),vec2(0,1.08))),-h.z)*.8-.01,62.));
  r=U(r,vec2(cilZ((q-vec3(1.02,.20,-.06)).zyx,.27,.08,.04),62.)); r=U(r,vec2(cilZ((q-vec3(1.10,.20,-.06)).zyx,.14,.07,.03),68.));
  float R=length(k.yz),an=atan(k.z,k.y),Rt=1.62+.20*smoothstep(.0,.85,an)-.10*smoothstep(-.8,-2.2,an)+.045*abs(sin(an*8.)); float pe=smax(smax(max(R-Rt,.96-R),abs(k.x)-.14-.07*smoothstep(1.,1.6,R),.20),max((an-.80)*R,(-an-2.1)*R),.26);
  r=U(r,vec2(pe*.7-.02,63.)); r=U(r,vec2(max(max(R-1.17,.96-R),max(abs(k.x)-.19,max((an-.84)*R,(-an-2.1)*R)))*.8-.02,62.));
  // cuello, coraza, hombreras y capa
  r=U(r,vec2(max(length(p.xz)-.27-.025*sin(p.y*42.),abs(p.y+.95)-.36)*.6,66.));
  float to=ell(p-vec3(0,-1.86,-.02),vec3(1.02,.72,.64)); to=smin(to,ell(p-vec3(0,-2.70,0),vec3(.74,.70,.54)),.28); r=U(r,vec2(to,61.));
  r=U(r,vec2(length(vec2(length(p.xz)-.44,p.y+1.24))-.10,62.));
  float ho=length((w-vec3(1.10,-1.42,-.02))*vec3(1.,1.12,1.))-.44; ho=max(ho,-(p.y+1.62)); r=U(r,vec2(ho*.85,p.y<-1.50?62.:61.));
  float cp=ell(p-vec3(0,-2.25,-.62),vec3(1.72+.10*sin(p.y*5.),1.25,.30)); r=U(r,vec2(cp*.8,64.));
  vec3 n=p-vec3(0,-1.80,.62); r=U(r,vec2(max(hexaP(n.xy,.27),abs(n.z)-.07)-.02,62.)); r=U(r,vec2(max(hexaP(n.xy,.16),abs(n.z)-.11)-.01,68.));
  // brazo y lanza
  vec3 E1=vec3(-1.72,-2.28,.42),H1=vec3(-2.42,-1.42,.74);
  r=U(r,vec2(cap(p,vec3(-1.14,-1.55,0),E1,.20,.17),60.)); r=U(r,vec2(length(p-E1)-.215,66.)); r=U(r,vec2(cap(p,mix(E1,H1,.24),mix(E1,H1,.76),.21,.27),61.)); vec3 u=normalize(H1-E1),m=p-mix(E1,H1,.78); float al=dot(m,u); r=U(r,vec2(max(length(m-u*al)-.30,abs(al)-.06)-.02,62.));
  vec3 g=p-H1; float ma=ell(g-vec3(.04,-.02,-.06),vec3(.24,.27,.20)); for(int i=0;i<4;i++){float y=.20-.135*float(i);ma=min(ma,cap(g,vec3(.17,y-.02,.06),vec3(-.16,y,.13),.082,.072));} r=U(r,vec2(ma,60.)); r=U(r,vec2(cap(g,vec3(.16,.22,.02),vec3(-.02,.34,.12),.085,.07),60.));
  r=U(r,vec2(cap(g,vec3(0,-1.7,0),vec3(0,2.30,0),.062,.062),67.)); r=U(r,vec2(cap(g,vec3(0,2.16,0),vec3(0,2.42,0),.13,.09),62.));
  vec3 l=g-vec3(0,2.90,0); float pu=max(abs(l.x)-.25*(l.y<-.20?smoothstep(-.56,-.20,l.y):1.-pow(max(0.,(l.y+.20)/.82),1.5)),abs(l.y-.03)-.60); r=U(r,vec2(max(pu,abs(l.z)-.07)*.6-.02,68.));
  // escudo con la lechuza encima
  vec3 s=p-vec3(1.98,-1.72,1.20); s.xz*=rot(.24); s.xy*=rot(-.06); float hx=hexaP(s.xy,1.00); r=U(r,vec2(smax(hx,abs(s.z)-.07,.07)-.03,hx>-.11?62.:69.));
  r=U(r,vec2(cap(p,vec3(1.14,-1.55,0),vec3(1.70,-2.2,.5),.20,.17),60.));
  r=U(r,lechuza(p-vec3(2.05,-.10,1.16)));
  // glorieta flotante: pretil, agua, chorros y base con luces
  vec3 b=p-vec3(0,-2.86,0); float rb=length(b.xz),ab2=atan(b.x,b.z);
  r=U(r,vec2(smax(max(rb-2.72,2.38-rb),abs(b.y)-.17,.09)-.03,73.)); r=U(r,vec2(cilY(b-vec3(0,.05,0),2.40,.08,.01),74.));
  r=U(r,vec2(max(rb-2.45-.9*(b.y+.16),abs(b.y+.34)-.20)*.7-.02,78.));
  float se=6.2831853/16.; if(rb>1.4&&rb<2.6&&b.y<1.) for(int j=-1;j<=1;j++){ float ai=(floor(ab2/se)+.5+float(j))*se; if(abs(ai)>2.) continue; float a2=ai+sign(ai)*.25; vec3 o=vec3(sin(ai),0,cos(ai)),o2=vec3(sin(a2),0,cos(a2)),fi=o2*1.98+vec3(0,.16,0); float ch=tubo(b,o*2.22+vec3(0,.05,0),mix(o,o2,.45)*2.14+vec3(0,1.12,0),fi,0.,t); r=U(r,vec2((ch-mix(.085,.030,t))*.8,81.));
    for(int i=0;i<3;i++){float f=float(i)-1.;r=U(r,vec2(length(b-fi-vec3(o2.z,0,-o2.x)*f*.12-vec3(0,.02-.03*abs(f),0))-.095+.022*abs(f),82.));} }
  // tránsito de la glorieta
  vec3 v=p-vec3(2.95,1.50,.10); v.xy*=rot(-.16); v.xz*=rot(.42); r=U(r,vochito(v,.74));
  return r;}
// ---------- Historieta: heroína agave (uQ 7) y servidor caído (uQ 8); sus colores están en colHistorieta ----------
// heroína: 3 piel 60 traje 61 guante 62 penca 63 espina 64 antifaz 65 pelo 66 amarillo 67 pulgar 80 nariz
// servidor: 70 gabinete 72 pantalla 73 boca 74 letrero 75 a 77 cables 78 conector 79 humo; 90 y más: pintado, sin contorno
vec3 cabH(vec3 p){vec3 q=p-vec3(-.05,-.99,.05);q.xz*=rot(uYaw);q.xy*=rot(uPose==1?-.05:.09);return q+vec3(0,-.75,0);}
vec2 pencas(vec3 p){
  vec2 r=vec2(1e2,62.); vec3 c=p-vec3(-.05,-1.55,-.62); if(c.z>.9)return vec2(c.z-.6,62.);
  for(int f=0;f<2;f++) for(int i=-5;i<=5;i++){ float k=float(i)+(f==1?.5:0.); if(k>5.2)continue; vec3 l=c-vec3(0,0,-.24*float(f)); l.xy*=rot(k*.37); l.z*=1.9;
    float La=(f==0?2.78:2.45)-.045*abs(k),d=min(cap(l,vec3(0),vec3(0,La*.42,0),.17,.31),cap(l,vec3(0,La*.42,0),vec3(0,La,0),.31,.012)); r=U(r,vec2(d*.5,l.y>La*.86?63.:abs(l.x)<.022&&l.y<La*.74?97.:62.)); }
  return r;}
vec2 punoH(vec3 p,vec3 m,vec3 dir,float s){ // puño cerrado: cuatro dedos doblados hacia la cámara y el pulgar cruzado
  vec3 y=normalize(dir),x=normalize(cross(y,vec3(0,0,1))),z=cross(x,y),l=(p-m)/s; l=vec3(dot(l,x),dot(l,y)-.24,dot(l,z));
  float d=box(l-vec3(0,.02,-.02),vec3(.30,.25,.19),.13); for(int i=0;i<4;i++){float k=-.225+.15*float(i);d=min(d,smin(cap(l,vec3(k,.22,.06),vec3(k,.15,.24),.088,.088),cap(l,vec3(k,.15,.24),vec3(k,-.06,.22),.088,.080),.03));}
  return U(vec2(d*s,61.),vec2(cap(l,vec3(-.30,-.10,.08),vec3(.06,-.10,.31),.095,.085)*s,67.));}
vec2 heroina(vec3 p){
  vec3 h=cabH(p),q=vec3(abs(h.x),h.yz);
  float c=ell(h-vec3(0,.20,0),vec3(.79,.84,.77)); c=smin(c,ell(h-vec3(0,-.42,.16),vec3(.50,.42,.52)),.28); c=smin(c,ell(q-vec3(.80,-.02,-.04),vec3(.10,.17,.10)),.04);
  c=smin(c,cap(p,vec3(-.05,-.70,-.02),vec3(-.05,-1.25,-.04),.25,.27),.06);
  vec2 r=vec2(c,3.);
  r=U(r,vec2(smin(ell(h-vec3(0,-.19,.80),vec3(.095,.080,.13)),cap(h,vec3(0,.02,.70),vec3(0,-.15,.80),.035,.06),.05),80.));
  // ojos y antifaz
  vec3 e=q-vec3(.305,.07,.55); r=U(r,vec2(length(e)-.285,4.)); r=U(r,vec2(max(length(e)-.312,-(e.y-.125-.34*e.x)),64.));
  float an=min((length((q.xy-vec2(.30,.06))/vec2(.45,.36))-1.)*.36,tri(q.xy,vec2(.36,.34),vec2(.62,-.14),vec2(1.00,.50))); an=max(max(ell(h-vec3(0,.20,0),vec3(.835,.885,.815)),an),-h.z); r=U(r,vec2(an*.8,64.));
  // pelo: casquete, fleco, patillas y coleta
  float ca=ell(h-vec3(0,.36,-.16),vec3(.93,.88,.90)); ca=max(ca,-max(max(h.y-.60,q.x-.72),-h.z)); 
  ca=smin(ca,cap(h,vec3(-.66,.50,.44),vec3(-.12,.90,.52),.13,.23),.10); ca=smin(ca,cap(h,vec3(-.12,.90,.52),vec3(.66,.62,.46),.23,.12),.10);
  ca=smin(ca,cap(q,vec3(.80,.35,-.02),vec3(.86,-.42,.10),.18,.035),.08); r=U(r,vec2(ca*.85,65.));
  vec3 o=h-vec3(-.30,1.10,-.50); float co=cap(o,vec3(-.10,.10,0),vec3(-.62,.34,-.05),.24,.38); co=smin(co,cap(o,vec3(-.62,.34,-.05),vec3(-1.25,.02,0.),.38,.33),.12); co=smin(co,cap(o,vec3(-1.25,.02,0.),vec3(-1.72,-.72,.10),.33,.03),.12); co=smin(co,cap(o,vec3(-.95,.10,.05),vec3(-1.22,-.78,.15),.26,.03),.06); r=U(r,vec2(co*.9,65.));
  r=U(r,vec2(length(vec2(length((o-vec3(-.16,.12,0)).yz*vec2(1.,1.))-.22,(o-vec3(-.16,.12,0)).x))-.09,66.));
  r=U(r,vec2(cap(q,vec3(.15,.395,.80),vec3(.56,.585,.60),.050,.030),65.));
  vec3 ar=q-vec3(.88,-.40,.02); r=U(r,vec2(max(abs(hexaP(ar.xy,.13))-.030,abs(ar.z)-.035)-.012,66.));
  // torso, emblema, cinturón
  vec3 w=vec3(abs(p.x+.05),p.yz); float to=ell(p-vec3(-.08,-1.82,-.02),vec3(.90,.66,.56)); to=smin(to,ell(p-vec3(-.16,-2.80,0),vec3(.62,.80,.46)),.30); to=smin(to,length(w-vec3(.90,-1.47,-.02))-.33,.18); to=smin(to,max(length(p.xz-vec2(-.05,-.03))-.34,abs(p.y+1.26)-.12),.08); r=U(r,vec2(to,60.));
  vec3 n=p-vec3(-.08,-1.84,.54); r=U(r,vec2(max(hexaP(n.xy,.37),abs(n.z)-.07)-.02,66.));
  r=U(r,vec2(max(abs(length((p.xz-vec2(-.16,0))*vec2(.78,1.))-.49)-.05,abs(p.y+2.92)-.11)-.02,66.));
  // brazo al frente, con el puño en primer plano
  vec3 E1=vec3(1.62,-1.34,.55),F1=vec3(2.18,-.52,1.35); r=U(r,vec2(cap(p,vec3(.92,-1.48,0),E1,.25,.21),60.)); float fo=cap(p,mix(E1,F1,.12),mix(E1,F1,.86),.24,.33); vec3 u=normalize(F1-E1),m=p-mix(E1,F1,.16); float al=dot(m,u); fo=min(fo,max(length(m-u*al)-.33,abs(al)-.07)-.02); r=U(r,vec2(fo,61.)); r=U(r,punoH(p,F1,u,1.62));
  // mano en la cintura
  vec3 E2=vec3(-1.92,-2.12,-.05),F2=vec3(-1.18,-2.78,.42); r=U(r,vec2(cap(p,vec3(-1.00,-1.48,0),E2,.25,.21),60.)); u=normalize(F2-E2); fo=cap(p,mix(E2,F2,.10),mix(E2,F2,.80),.23,.22); m=p-mix(E2,F2,.16); al=dot(m,u); fo=min(fo,max(length(m-u*al)-.31,abs(al)-.07)-.02); r=U(r,vec2(fo,61.)); r=U(r,punoH(p,mix(E2,F2,.86),u,1.0));
  return U(r,pencas(p));}
vec3 inclina(vec3 p){p.xy*=rot(-.16);p.xz*=rot(.36);return p;}
vec2 servidor(vec3 p){
  float t; vec3 l=inclina(p),q=vec3(abs(l.x),l.yz); vec2 r=vec2(box(l,vec3(1.18,1.72,.78),.13),70.);
  r=U(r,vec2(box(l-vec3(0,.62,.74),vec3(.98,.52,.12),.10),72.)); r=U(r,vec2(box(l-vec3(0,-.42,.74),vec3(.98,.42,.10),.08),73.));
  for(int i=0;i<2;i++) r=U(r,vec2(box(l-vec3(0,-1.12-.34*float(i),.78),vec3(.98,.13,.07),.05),71.));
  vec3 s=l-vec3(-.05,2.10,.10); s.xy*=rot(.10); r=U(r,vec2(box(s,vec3(.74,.33,.30),.08),74.));
  vec3 a[7]=vec3[7](vec3(-1.1,.9,0),vec3(-1.15,-.2,.1),vec3(-1.1,-1.3,.2),vec3(1.1,1.0,-.1),vec3(1.15,.1,.1),vec3(1.1,-1.2,.2),vec3(-.6,1.7,-.2));
  vec3 b[7]=vec3[7](vec3(-2.3,1.9,.2),vec3(-2.6,-.4,.6),vec3(-1.9,-2.4,.6),vec3(2.0,2.2,.1),vec3(2.5,.7,.6),vec3(2.2,-1.1,.9),vec3(-.9,3.0,.1));
  vec3 c[7]=vec3[7](vec3(-2.5,.75,.5),vec3(-2.35,-1.25,.9),vec3(-2.7,-2.1,1.),vec3(2.75,1.35,.5),vec3(2.65,-.45,.9),vec3(2.4,-2.1,1.),vec3(-1.9,2.35,.3));
  for(int i=0;i<7;i++){ float d=tubo(l,a[i],b[i],c[i],.115,t); r=U(r,vec2(d*.9,float(75+i%3))); vec3 z=normalize(c[i]-b[i]),k=l-c[i]-z*.12; float az=dot(k,z); r=U(r,vec2(max(length(k-z*az)-.19,abs(az)-.19)-.02,78.)); k-=z*.28; az=dot(k,z); r=U(r,vec2(max(length(k-z*az)-.10,abs(az)-.12),66.)); }
  vec3 h=p-vec3(.95,2.35,-.6); float hu=length(h)-.42; hu=smin(hu,length(h-vec3(.48,.22,0))-.34,.08); hu=smin(hu,length(h-vec3(-.40,.30,0))-.32,.08); hu=smin(hu,length(h-vec3(.10,.52,0))-.36,.08); r=U(r,vec2(hu,79.));
  return r;}
vec2 mapa(vec3 p){return uQ==2?bicho(p):uQ==3?sonidero(p):uQ==4?bafle(p):uQ==5?pulpo(p):uQ==6?minerva(p):uQ==7?heroina(p):uQ==8?servidor(p):luchador(p);}

vec3 nor(vec3 p){vec2 e=vec2(.0016,-.0016);return normalize(e.xyy*mapa(p+e.xyy).x+e.yyx*mapa(p+e.yyx).x+e.yxy*mapa(p+e.yxy).x+e.xxx*mapa(p+e.xxx).x);}
float sombra(vec3 p,vec3 l){float t=.06;for(int i=0;i<90;i++){float d=mapa(p+l*t).x;if(d<.002)return 0.;t+=clamp(d*.7,.008,.16);if(t>4.5)break;}return 1.;}
float dig(vec2 p,int n){ // siete segmentos
  float s=1e3;vec2 a=vec2(-.09,.17),b=vec2(.09,.17),c=vec2(-.09,0.),d=vec2(.09,0.),e=vec2(-.09,-.17),f=vec2(.09,-.17);
  s=min(s,seg(p,a,b));s=min(s,seg(p,e,f));if(n==5){s=min(s,min(seg(p,a,c),min(seg(p,c,d),seg(p,d,f))));}else if(n==3){s=min(s,min(seg(p,b,f),seg(p,c,d)));}else{s=min(s,min(seg(p,a,e),seg(p,b,f)));}return s-.036;}

int pintaMinerva(vec3 p,int id){
  vec3 h=cabM(p); vec2 q=vec2(abs(h.x),h.y);
  if(id==4&&p.x<1.4){ vec2 e=vec2(h.x-sign(h.x)*.315,h.y-.07)-vec2(.055,-.02)+vec2(sign(h.x)*.03,0.); float k=hexaP(e,.145); if(length(e-vec2(-.045,.055))<.032)return 96; return k<-.085?5:k<-.0?92:4; }
  if(id==60&&h.y>-1.&&h.z>0.&&p.y>-1.){
    vec2 m=h.xy-vec2(.03,-.50); m.y-=1.1*m.x*m.x+.16*m.x; float la=max(abs(m.y)-.066*(1.-pow(min(1.,abs(m.x)/.21),2.)),abs(m.x)-.21); if(abs(m.x)<.25&&abs(m.y)<.012)return 91; if(la<0.)return 90;
    vec2 j=q-vec2(.50,-.27); if(h.x<0.&&hexaP(j,.068)<0.)return hexaP(j,.040)<0.?96:92;
    if(h.x>0.&&length((q-vec2(.47,-.25))*vec2(1.,1.3))<.105)return 97;
    if(abs(q.x-.34-.10*h.y)<.010&&h.y<-.34)return 93; }
  if(id==63){ vec3 k=h-vec3(0,.42,-.08); float R=length(k.yz),an=atan(k.z,k.y); if(abs(sin(an*8.))<.10&&R>1.22)return 94; if(R>1.50)return 95; }
  if(id==62&&h.z>.4&&h.y>.5&&h.y<1.1&&p.y>0.&&p.x<1.3){ float k=hexaP(h.xy-vec2(0,.69),.125); if(k<0.)return k>-.045?91:92; }
  if(id==61&&p.y<-1.&&p.x>-1.4&&p.x<1.&&p.z>.1){ if(abs(abs(p.x)-.52-.10*sin((p.y+2.3)*3.))<.016&&p.y>-2.6)return 98; if(abs(p.y+2.36)<.016)return 98; }
  if(id==69){ vec3 s=p-vec3(1.98,-1.72,1.20); s.xz*=rot(.24); s.xy*=rot(-.06); float k=-hexaP(s.xy,1.00)-.11; int i=int(floor(k/.095)); if(k<.76)return i%2==0?91:i==1?100:i==3?101:i==5?102:103; return 62; }
  if(id==71){ vec2 e=vec2(abs(p.x-2.05)-.155,p.y+.10-.13); float d=length(e); return d<.060?5:d<.118?92:71; }
  if(id==70&&p.z>1.2&&p.y<-.18){ vec2 k=p.xy-vec2(2.05,-.25); k.y+=.05*abs(sin(k.x*22.)); if(abs(fract(k.y/.11)-.5)<.13)return 99; }
  if(id==73){ float a=atan(p.x,p.z)/6.2831853*36.; if(abs(fract(a)-.5)>.465&&length(p.xz)>2.5)return 104; }
  if(id==74){ float R=length(p.xz)+.05*sin(atan(p.x,p.z)*7.); if(abs(fract(R/.42)-.5)<.07)return 105; }
  if(id==78){ float a=atan(p.x,p.z)/6.2831853*30.; if(abs(fract(a)-.5)<.20&&abs(p.y+3.17)<.055)return 92; }
  if(id==76){ vec3 v=p-vec3(2.95,1.50,.10); v.xy*=rot(-.16); v.xz*=rot(.42); v/=.74; if(v.y>.20&&v.y<.56){ if(abs(v.z)>.16&&v.x>-.34&&v.x<.44&&abs(v.x-.06)>.035&&v.y<.53-.5*v.x*v.x)return 106; if(abs(v.z)<.27&&(v.x<-.36))return 106; } }
  return id;}
vec3 colMinerva(int i){
  if(i==4)return vec3(1.,.985,.97); if(i==5||i==79||i==91)return vec3(.10,.06,.16); if(i==60)return vec3(.89,.82,.985); if(i==61)return vec3(.12,.69,.70); if(i==62)return vec3(1.,.78,.25); if(i==63)return vec3(1.,.25,.55); if(i==64)return vec3(.42,.20,.78); if(i==65)return vec3(.60,.42,.92); if(i==66)return vec3(.33,.27,.50);
  if(i==67)return vec3(1.,.93,.80); if(i==68||i==92)return vec3(.26,.95,.95); if(i==69)return vec3(.16,.09,.34); if(i==70)return vec3(.99,.60,.18); if(i==71||i==96)return vec3(1.,.97,.90); if(i==72)return vec3(1.,.86,.34); if(i==73)return vec3(.80,.72,.95); if(i==74)return vec3(.16,.66,.86); if(i==80)return vec3(.89,.82,.985); if(i==81)return vec3(.62,.95,1.); if(i==82)return vec3(.95,1.,1.); if(i==75||i==105)return vec3(.68,.97,1.); if(i==76)return vec3(1.,.80,.24); if(i==78)return vec3(.36,.25,.62);
  if(i==90)return vec3(.93,.24,.52); if(i==93)return vec3(.70,.60,.88); if(i==94)return vec3(.80,.12,.42); if(i==95)return vec3(1.,.50,.45); if(i==97)return vec3(1.,.66,.84); if(i==98)return vec3(.07,.48,.52); if(i==99)return vec3(.86,.42,.10); if(i==100)return vec3(1.,.60,.10); if(i==101)return vec3(1.,.22,.58); if(i==102)return vec3(.60,.40,1.); if(i==103)return vec3(.18,.90,.77); if(i==104)return vec3(.56,.46,.78); if(i==106)return vec3(.20,.14,.40);
  return vec3(1.,0.,1.);}
int pintaHistorieta(vec3 p,int id){
  if(uQ==7){
    vec3 h=cabH(p); vec2 q=vec2(abs(h.x),h.y);
    if(id==4){ vec2 e=vec2(h.x-sign(h.x)*.305,h.y-.07)-vec2(uPose==1?-.03:.03,-.01)+vec2(sign(h.x)*.05,0.); if(length(e-vec2(-.045,.055))<.030)return 96; float d=length(e*vec2(1.,.92)); return d<.070?5:d<.135?94:4; }
    if(id==3&&h.z>.2&&h.y<-.2&&h.y>-.9){ vec2 m=h.xy-vec2(.05,-.47); m.y-=.45*m.x*m.x+.12*m.x; float bo=max(length(m/vec2(.30,.25))-1.,m.y*3.); if(bo<0.){ if(m.y>-.075&&bo<-.04)return 7; return length((m-vec2(.0,-.24))/vec2(.17,.11))<1.?95:5; } }
    if(id==65&&h.z>.2&&h.y>.55){ if(abs(h.y-.985+.40*abs(h.x+.04))<.052)return 98; }
    if(id==66&&p.y<-1.3&&p.y>-2.4){ vec2 n=p.xy-vec2(-.08,-1.84); float k=hexaP(n,.37); if(k<-.065){ n.y+=.17; float d=1e3; for(int i=-3;i<=3;i++){vec2 l=n*rot(-float(i)*.46);d=min(d,segT(l,vec2(0),vec2(0,.36-.030*abs(float(i))),.046,.008));} return d<0.?99:5; } }
    if(id==60&&p.z>0.){ float x=abs(p.x+.10); if(abs(x-.50-.14*(p.y+1.9))<.020&&p.y<-1.55&&p.y>-2.8)return 93; }
    return id; }
  vec3 l=inclina(p);
  if(id==72){ vec2 a=vec2(l.x+.45,l.y-.62),b=vec2(l.x-.45,l.y-.62); if(max(abs(a.x),abs(a.y))<.27&&min(abs(a.x+a.y),abs(a.x-a.y))<.105)return 91; if(length(b)<.33&&b.y<.16+.40*b.x)return length(b-vec2(-.06,-.05))<.10?5:92; return 72; }
  if(id==73){ float x=abs(fract(l.x/.28)-.5)*2.,y=l.y+.42; if(abs(l.x)<.86){ if(y>.30-.26*(1.-x)&&y<.34)return 7; if(y<-.30+.22*x&&y>-.34)return 7; } return 73; }
  if(id==71){ if(l.x>.55&&l.x<.86&&abs(fract(l.x/.11)-.5)<.28&&abs(fract((l.y+1.12)/.34+.5)-.5)<.11)return l.x>.76?91:92; if(l.x<.35&&abs(fract(l.x/.13)-.5)<.17&&abs(fract((l.y+1.12)/.34+.5)-.5)<.20)return 90; }
  if(id==74){ vec2 s=l.xy-vec2(-.05,2.10); s=s*rot(-.10)/1.02; float d=min(dig(s-vec2(-.34,0),5),min(dig(s,0),dig(s-vec2(.34,0),3))); if(d<0.)return 91; }
  if(id==70&&l.z>.5){ vec2 z=l.xy-vec2(1.04,.0); float y=abs(fract(z.y*1.6)-.5)*.16; if(abs(z.x+.05-y)<.018&&l.y>.3&&l.y<1.5)return 5; }
  return id;}
vec3 colHistorieta(int i){
  if(i==3||i==80)return uPiel; if(i==4||i==96)return vec3(1.,.985,.95); if(i==5)return vec3(.10,.06,.14); if(i==7)return vec3(1.,.97,.89);
  if(i==60)return vec3(.95,.20,.50); if(i==61||i==67||i==64)return vec3(.42,.24,.86); if(i==62)return vec3(.12,.68,.50); if(i==63)return vec3(1.,.42,.62); if(i==65)return vec3(.25,.13,.34); if(i==66)return vec3(1.,.81,.22); if(i==93)return vec3(.74,.10,.38); if(i==94)return vec3(.42,.24,.14); if(i==95)return vec3(.94,.36,.46); if(i==97)return vec3(.08,.54,.42); if(i==98)return vec3(.95,.30,.60); if(i==99)return vec3(.20,.84,.62);
  if(i==70)return vec3(.36,.33,.55); if(i==71)return vec3(.50,.47,.70); if(i==72)return vec3(.11,.08,.20); if(i==73)return vec3(.20,.05,.14); if(i==74)return vec3(.11,.08,.20); if(i==75)return vec3(1.,.62,.15); if(i==76)return vec3(.20,.84,.76); if(i==77)return vec3(1.,.30,.58); if(i==78)return vec3(.93,.90,1.); if(i==79)return vec3(.78,.74,.88); if(i==90)return vec3(.24,.20,.40); if(i==91)return vec3(1.,.27,.27); if(i==92)return vec3(1.,.86,.25);
  return vec3(1.,0.,1.);}
int pinta(vec3 p,int id){ // colores por zona, pintados sobre la forma
  if(uQ==4)return id;
  if(uQ==6)return pintaMinerva(p,id);
  if(uQ>=7)return pintaHistorieta(p,id);
  if(uQ==5){
    if(id==4){vec2 e=vec2(abs(p.x)-.40+(p.x<0.?-.05:.05),p.y-.05);return length(max(abs(e)-vec2(.078,.012),0.))<.060?5:4;}
    if(id==60&&p.z>.2&&p.y>-.95&&p.y<-.25&&abs(p.x)<.6){vec2 m=p.xy-vec2(0,-.43);float bo=max(length(m/vec2(.40,.36))-1.,(m.y-.28*m.x*m.x)*2.6);if(bo<0.){if(m.y-.28*m.x*m.x>-.085&&bo<-.03)return 7;if(length((m-vec2(.04,-.34))/vec2(.24,.16))<1.)return 94;return 8;}}
    if(id==60&&p.z>.0){vec2 k=vec2(abs(p.x)-.70,p.y+.38);if(length(k*vec2(1.,1.3))<.125&&p.z>.3)return 95;}
    if(id==60&&p.y>.5&&p.z>-.1){if(length(p.xy-vec2(-.72,.92))<.13||length(p.xy-vec2(-.50,1.18))<.075||length(p.xy-vec2(.86,.72))<.10||length(p.xy-vec2(-.92,.62))<.06)return 90;}
    if(id==63){vec3 g=p-vec3(.10,1.56,-.10);g.xy*=rot(.13);float k=hexaP(g.xy-vec2(0,.085),.185);if(g.z>.2&&k<0.)return k>-.055?64:k>-.10?63:64;if(g.y<-.14)return 64;}
    if(id==65&&p.y<-1.10&&p.z>.62){vec2 k=mod(p.xy*vec2(1.,1.)+vec2(.09,0.),.18)-.09;if(length(k)<.034)return 96;}
    if(id==66){float k=hexaP(p.xy-vec2(0,-2.02),.22);if(k<0.&&k>-.06)return 64;if(k<-.10)return 64;}
    if(id==67&&p.x<-2.2&&p.z<1.0){vec3 t=p-vec3(-2.98,0,-.05);float an=atan(t.x,t.z),y=t.y*3.98+.143*sin(an*3.)+.25,f=fract(y),b=floor(y);if(f<.15)return 91;if(sin(an*4.+b*2.3)>.55&&f>.45)return 92;}
    if(id==68){vec2 k=vec2(p.x+2.98,p.y-.96);vec2 o=abs(fract(vec2(k.x+k.y,k.x-k.y)*3.2)-.5);if(max(o.x,o.y)>.42)return 97;}
    if(id==70&&p.z>.9){vec3 h=vec3(-1.92,-.80,1.05),dk=normalize(vec3(-.74,.67,-.06)),lt=normalize(cross(dk,vec3(0,0,1)));if(dot(p-h,lt)<-.06)return 98;}
    if(id==74){vec3 l=p-vec3(2.08,-2.02,1.15);float k=hexaP(l.xy-vec2(0,.02),.20);if(k<0.&&k>-.055)return 96;if(k<-.095)return 96;vec2 j=l.xy-vec2(-.52,.24);if(length(j)<.115)return length(j)<.06?100:101;if(hexaP(l.xy-vec2(.54,.26),.11)<0.)return 102;if(box(vec3(l.xy-vec2(.48,-.32),0.),vec3(.17,.065,1.),.03)<0.)return 100;}
    if(id==72&&p.x<0.){vec2 k=p.xy-vec2(-1.56,1.00);if(length((k-vec2(-.20,.06))*vec2(1.,1.5))<.062||length((k-vec2(.10,-.04))*vec2(1.,1.5))<.075||length((k-vec2(.27,.09))*vec2(1.,1.4))<.042||length((k-vec2(-.04,.15))*vec2(1.,1.5))<.040)return 103;}
    if(id==75&&p.z>.3){vec3 s=p-vec3(1.80,1.12,.36);s.xy*=rot(.30);vec2 k=s.xy-vec2(0,.20);if(length(k)<.165){vec2 g=k-vec2(0,-.03);return min(length(g)-.062,segT(g,vec2(0),vec2(0,.125),.056,.004))<0.?99:96;}}
    return id;}
  if(uQ==3){
    if(id==4){vec2 e=vec2(p.x-sign(p.x)*.37,p.y-.11)-vec2(-.04,-.10)+vec2(sign(p.x)*.05,0.);return length(max(abs(e)-.032,0.))<.050?5:4;}
    if(id==31){float b=floor(p.x/.095+.5);float x=p.x-b*.095;float y=p.y+.430-1.15*b*.095*b*.095;if(abs(b)<3.5&&max(abs(x)-.033,abs(y)-.035-.030*abs(sin(b*2.1+1.)))<0.)return 46;}
    if(id==41&&p.z>1.5){float b=floor(p.x/.20+.5);float x=p.x-b*.20,y=p.y+3.52;float a=.16+.50*abs(sin(b*1.7+.6)*cos(b*.63));if(abs(b)<12.5&&abs(x)<.070&&y>0.&&y<a&&fract(y/.105)<.74)return y>.44?49:y>.26?53:46;}
    if(id==10){float k=hexaP(p.xy-vec2(0,-1.86),.24);return k>-.065?10:(k>-.115?30:10);}
    if(id==43){vec3 c=p-vec3(0,-2.50,1.02);c.yz*=rot(-.72);float R=length(vec2(abs(c.x)-1.72,c.z));if(abs(R-.36)<.012||abs(R-.27)<.010)return 52;}
    return id;}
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
  if(uQ==6)return colMinerva(i);
  if(uQ>=7)return colHistorieta(i);
  if(i==1||i==9)return uBase; if(i==2)return uTrim; if(i==3||i==13)return uPiel; if(i==15)return vec3(.335,.185,.185); if(i==16)return vec3(.99,.76,.22); if(i==4)return vec3(1.,.985,.94); if(i==5||i==8)return vec3(.10,.06,.14);
  if(i==6)return uSuit; if(i==7)return vec3(1.,.97,.88); if(i==10)return vec3(.99,.76,.22); if(i==14)return uBase; if(i==11)return uPiel*vec3(.925,.885,.865); if(i==12)return mix(uBase*.55,vec3(.16,.06,.22),.25);
  if(i==60)return vec3(.545,.345,.90); if(i==61)return vec3(.47,.28,.82); if(i==63||i==66||i==73||i==96)return vec3(1.,.955,.86); if(i==64||i==65)return vec3(.88,.20,.26); if(i==67)return vec3(.86,.34,.17); if(i==68)return vec3(1.,.77,.20); if(i==69||i==81)return vec3(.16,.66,.44); if(i==70)return vec3(.72,.80,.86); if(i==71)return vec3(.24,.17,.33); if(i==72)return vec3(.98,.83,.50); if(i==74)return vec3(.16,.72,.68); if(i==75)return vec3(.88,.20,.20); if(i==76||i==82)return vec3(1.,.97,.90); if(i==77)return vec3(.80,.86,.89);
  if(i==80)return vec3(1.,.66,.80); if(i==90)return vec3(.42,.23,.78); if(i==91)return vec3(.58,.17,.13); if(i==92)return vec3(.97,.56,.25); if(i==93)return vec3(.86,.42,.66); if(i==94)return vec3(.97,.42,.52); if(i==95)return vec3(.80,.42,.90); if(i==103)return vec3(.84,.56,.27); if(i==99)return vec3(.88,.20,.20); if(i==100)return vec3(1.,.80,.24); if(i==101)return vec3(.90,.24,.50); if(i==102)return vec3(.545,.345,.90); if(i==97)return vec3(.86,.52,.12); if(i==98)return vec3(.93,.97,1.);
  if(i==30)return vec3(.965,.54,.14); if(i==31)return vec3(.075,.10,.17); if(i==33)return vec3(.16,.66,.50); if(i==34)return vec3(.90,.24,.50); if(i==35)return vec3(.90,.22,.50); if(i==36||i==51)return vec3(.20,.19,.30); if(i==37||i==43)return vec3(.13,.12,.20); if(i==38)return vec3(1.,.80,.24); if(i==39||i==47)return vec3(1.,.965,.88); if(i==40)return vec3(.52,.58,.68); if(i==41)return vec3(.16,.15,.30); if(i==42)return vec3(.44,.33,.76); if(i==44)return vec3(.18,.82,.72); if(i==45)return vec3(1.,.80,.24); if(i==46)return vec3(.20,.90,.72); if(i==48)return vec3(1.,.80,.24); if(i==53)return vec3(1.,.80,.24); if(i==49)return vec3(1.,.30,.42); if(i==50)return vec3(.86,.20,.44); if(i==52)return vec3(.30,.28,.42);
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
  if(id==26||id==23||id==46||id==49||id==53)sh=c*.92; if(id==5||id==8)sh=c; if(id==4||id==7)sh=vec3(.80,.77,.88); if(id==22)sh=c*.8; if(id==72)sh=vec3(.93,.70,.38); if(id==103)sh=c*.9; if(uQ>=7&&(id==91||id==92||id==98||id==99))sh=c*.92; if(uQ==6&&(id==68||id==92||id==105||id>=100&&id<=103))sh=c; if(id==99||id==7&&uQ==5)sh=c*.92;
  vec3 k=mix(sh,c,s);
  // brillo duro en tela y metal
  float sp=dot(n,normalize(L+normalize(vec3(0,0,1)))); float lim=(id==20||id==10)?.975:.988;
  if(s>.5&&sp>lim&&(id==1||id==20||id==24||id==10||id==30||id==35||id==50||id==60||id==75||uQ==6&&(id==61||id==62||id==63||id==76)||uQ==7&&(id==60||id==61||id==65||id==67)||uQ==8&&(id==70||id==79)))k=mix(c,vec3(1),id==20||id==10?.55:.30);
  float rim=dot(n,normalize(vec3(.95,.10,-.25))); if(rim>.72&&s<.5&&(id==20||id==21||id==1||id==3||id==6||id==9||id==30||id==33||id==35||id==60))k=mix(c,uQ==5?vec3(1.,.72,.45):uQ>=2?vec3(1.,.55,.75):vec3(1.,.75,.55),.35);
  oC=vec4(k,1.); oA=vec4(float(id)+(uQ!=2&&id==7?0.:0.),t,n.x,n.y);
}
