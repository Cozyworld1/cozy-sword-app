"use strict";
// Plumpaw Zauber-Shader. Eine Datei für alle Spiele, eigener Code ohne fremde Quellen.
// Zwei durchsichtige WebGL-Ebenen: "Stimmung" liegt hinter den Knöpfen, "Funken" kurz über allem.
// Beide nehmen keine Tipper an. Bei "weniger Bewegung" und im Hintergrund ruhen sie.
(() => {
  const SPIEL = document.currentScript.dataset.spiel, $ = s => document.querySelector(s);
  const KOPF = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform vec2 u_gr;uniform float u_t;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 q){vec3 a=fract(vec3(q.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
vec2 h22(vec2 q){return vec2(h2(q),h2(q+71.7));}
float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fb(vec2 x){return .55*n2(x)+.3*n2(x*2.1+7.)+.15*n2(x*4.3+3.);}
mat2 dreh(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 bunt(float x){return .5+.5*cos(6.2832*(x+vec3(0.,.33,.67)));}
vec3 pastell(float x){return mix(vec3(1.),bunt(x),.42);}
const vec3 BRAUN=vec3(.42,.26,.22);
void drauf(inout vec4 c,vec3 f,float a){c=c*(1.-a)+vec4(f*a,a);}
void licht(inout vec4 c,vec3 f){c.rgb+=f*(1.-c.rgb);c.a=max(c.a,max(f.r,max(f.g,f.b))*.55);}
float herz(vec2 p){p.y=-p.y;p.x=abs(p.x);p.y+=.55;if(p.y+p.x>1.)return length(p-vec2(.25,.75))-.3536;return min(length(p-vec2(0.,1.)),length(p-.5*max(p.x+p.y,0.)))*sign(p.x-p.y);}
float stern(vec2 p){p.y=-p.y;float a=atan(p.x,p.y),k=6.2832/5.;a=mod(a+k*.5,k)-k*.5;vec2 q=length(p)*vec2(cos(a),abs(sin(a)));vec2 s=vec2(1.,0.),e=vec2(cos(k*.5),sin(k*.5))*.55,d=e-s;return dot(q-s,normalize(vec2(-d.y,d.x)))*-1.;}
float pfote(vec2 p){float d=length((p-vec2(0.,.28))*vec2(.85,1.1))-.42;p.x=abs(p.x);d=min(d,length(p-vec2(.25,-.5))-.2);return min(d,length(p-vec2(.62,-.12))-.18);}
`;
  // ---------- Stimmung: vierzehn Arten ----------
  const STIMMUNG = KOPF + `uniform int u_art;uniform float u_da;uniform vec3 u_ort;
void main(){vec2 p=vec2(v.x,1.-v.y)*u_gr;float t=u_t;vec4 c=vec4(0.);float px=1.2;
if(u_art==1){ // Seifenblasen mit schillernder Haut
 for(int l=0;l<3;l++){float L=float(l),g=170.-L*38.;vec2 q=p+vec2(sin(t*.5+p.y*.012+L*2.)*12.,t*(16.+L*7.)+L*61.);vec2 id=floor(q/g);vec2 h=h22(id+L*9.);if(h2(id+3.3)>.55)continue;float r=g*(.1+.13*h.x);vec2 f=(fract(q/g)-.5)*g-(h-.5)*(g-2.*r-8.);f+=vec2(sin(t*2.+h.x*9.),cos(t*1.7+h.y*9.))*1.2;float d=length(f)/r;if(d>1.15)continue;
  float haut=smoothstep(.45,1.,d)*smoothstep(1.03,.97,d);vec3 f1=pastell(d*1.6+f.y/r*.45+n2(f/r*2.+t*.4)*.6+h.x);drauf(c,f1,haut*.62+.07*step(d,1.));drauf(c,mix(f1,BRAUN,.45),smoothstep(.06,.0,abs(d-.98))*.55);drauf(c,vec3(1.),smoothstep(.2,.08,length(f/r-vec2(-.38,-.42)))*.95+smoothstep(.1,.04,length(f/r-vec2(.42,.4)))*.6);}
}else if(u_art==2||u_art==10){ // Kirschblüten oder Zuckerstreusel
 for(int l=0;l<3;l++){float L=float(l),g=120.-L*18.;vec2 q=p+vec2(sin(t*.6+p.y*.01+L)*18.-t*9.,-t*(22.+L*9.)+L*47.);vec2 id=floor(q/g);vec2 h=h22(id+L*5.);if(h2(id+1.7)>.42)continue;vec2 f=(fract(q/g)-.5)*g-(h-.5)*g*.6;f=dreh(t*(h.x-.5)*2.4+h.y*6.28)*f;float s=5.+4.*h.x-L;
  if(u_art==2){f.x/=.45+.55*abs(cos(t*1.3+h.y*9.));float d=length(f*vec2(1.,.62)+vec2(0.,abs(f.x)*.22))-s*.72;d=max(d,s*.4-length(f-vec2(0.,-s*1.35)));drauf(c,BRAUN,smoothstep(1.4,.2,d-1.1)*.45);drauf(c,mix(vec3(1.,.74,.8),vec3(1.,.93,.94),smoothstep(-s,s,f.y)),smoothstep(.6,-.6,d));}
  else{f.y-=clamp(f.y,-s*.6,s*.6);float d=length(f)-s*.3;drauf(c,BRAUN,smoothstep(1.4,.2,d-1.)*.4);drauf(c,pastell(floor(h.x*6.)/6.)*vec3(1.,.95,.92),smoothstep(.6,-.6,d));}}
}else if(u_art==3){ // Dampf aus Tasse und Topf
 vec2 q=(p-u_gr*u_ort.xy)/u_gr.y/u_ort.z;float y=-q.y;for(int i=0;i<3;i++){float I=float(i)-1.;float x=q.x-I*.11-sin(y*13.-t*1.1+I*2.)*.022*(y*3.+.3)-(n2(vec2(y*7.-t*.7,I*5.))-.5)*.09*y*4.;float b=.014+y*.075;float d=smoothstep(b,.0,abs(x))*smoothstep(0.,.05,y)*smoothstep(.36,.08,y)*(.35+.65*n2(vec2(x*30.,y*12.-t*1.5)));drauf(c,vec3(1.,.985,.96),d*.75);}
}else if(u_art==4){ // Glühwürmchen mit Mondstaub
 for(int l=0;l<3;l++){float L=float(l),g=130.-L*22.;vec2 q=p+vec2(L*39.,t*(3.+L*2.));vec2 id=floor(q/g);vec2 h=h22(id+L*4.);if(h2(id+5.)>.5)continue;vec2 f=(fract(q/g)-.5)*g-vec2(sin(t*.7+h.x*20.),cos(t*.9+h.y*20.))*g*.2;float d=length(f),an=pow(.5+.5*sin(t*1.4*(.6+h.x)+h.y*20.),2.);vec3 w=mix(vec3(1.,.86,.42),vec3(.78,1.,.55),h.x);licht(c,w*(exp(-d*d/90.)*.42+smoothstep(2.6,1.2,d))*an);}
}else if(u_art==5){ // Schnee: vorn weich und groß, hinten kleine Kristalle
 for(int l=0;l<4;l++){float L=float(l),g=128.-L*22.;vec2 q=p+vec2(sin(t*.45+p.y*.009+L*1.7)*22.,-t*(38.-L*6.)+L*53.);vec2 id=floor(q/g);vec2 h=h22(id+L*8.);if(h2(id+2.)>.6)continue;vec2 f=(fract(q/g)-.5)*g-(h-.5)*g*.55;float d=length(f);if(l==0){drauf(c,vec3(1.),smoothstep(15.,3.,d)*.2);continue;}
  f=dreh(t*.5*(h.x-.5)+h.y*3.)*f;float s=5.4-L*.7,a=mod(atan(f.y,f.x)+.5236,1.0472)-.5236;vec2 k=d*vec2(cos(a),abs(sin(a)));float e=max(k.y-.55,k.x-s);vec2 z=k-vec2(s*.6,0.);e=min(e,max(abs(z.y-z.x*1.4)-.6,max(-z.x,z.x-s*.28)));drauf(c,vec3(.97,.985,1.),smoothstep(.8,-.3,e)*.9);}
}else if(u_art==6){ // Lichtnetz unter Wasser
 vec2 q=p/92.;q+=vec2(sin(q.y*1.3+t*.5),cos(q.x*1.1+t*.42))*.28;q+=(vec2(n2(q*2.3+t*.3),n2(q*2.3+9.-t*.26))-.5)*.42;float m=9.,m2=9.;vec2 i=floor(q),f=fract(q);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 k=vec2(x,y),h=h22(i+k);vec2 r=k+.5+.4*sin(t*.8+6.28*h)-f;float d=dot(r,r);if(d<m){m2=m;m=d;}else m2=min(m2,d);}
 float netz=pow(smoothstep(.34,.0,sqrt(m2)-sqrt(m)),4.)*(.6+.8*n2(q*1.4+4.));float tief=1.-p.y/u_gr.y*.55;licht(c,vec3(.82,1.,.98)*netz*.34*tief);float st=fb(vec2((p.x+p.y*.35)/70.,t*.12));licht(c,vec3(.75,.97,1.)*smoothstep(.5,.85,st)*.2*smoothstep(.75,0.,p.y/u_gr.y));
}else if(u_art==7){ // Sternennebel und Sternschnuppe
 vec2 q=p/u_gr.x;float n=fb(q*2.6+vec2(t*.02,-t*.013)),m=fb(q*4.1+n*1.6-t*.016);licht(c,mix(vec3(.95,.45,.75),vec3(.38,.5,1.),m)*smoothstep(.42,.85,n)*.38);
 vec2 g=p/38.,id=floor(g);vec2 h=h22(id);vec2 f=(fract(g)-.5-(h-.5)*.6)*38.;float a=step(.72,h2(id+9.))*(.45+.55*sin(t*(1.+h.x*2.)+h.y*20.));licht(c,vec3(1.,.95,.8)*a*(smoothstep(1.6,.3,length(f))+exp(-abs(f.x*f.y)*.9-length(f)*.28)*.7));
 float z=t/6.5,k=floor(z),w=fract(z)*6.5;vec2 s0=vec2(.15+.6*h1(k),.06+.25*h1(k+4.))*u_gr,r=normalize(vec2(1.,.42));vec2 s=p-s0-r*w*430.;float x=dot(s,r),y=abs(dot(s,vec2(-r.y,r.x)));if(w<1.1)licht(c,vec3(1.,.96,.82)*smoothstep(1.8,0.,y)*smoothstep(-130.,0.,x)*step(x,0.)*smoothstep(1.1,.6,w));
}else if(u_art==8){ // Sonnenflecken durch Blätter
 vec2 q=p/82.+vec2(sin(t*.35)*.18,cos(t*.28)*.12);float b=0.;for(int i=0;i<3;i++){float I=float(i);vec2 k=dreh(.5+I*.9)*q*(1.+I*.5)+I*7.3;k.x+=sin(t*.5+I+k.y*.7)*.14;vec2 id=floor(k),h=h22(id+I*3.);float d=length((fract(k)-.5-(h-.5)*.4)*vec2(1.,1.2))-(.1+.12*h.x);b+=smoothstep(.09,-.09,d)*.55*step(.25,h.y);}
 b=clamp(b,0.,1.);float n=smoothstep(.36,.66,fb(p/190.+t*.02));drauf(c,vec3(.2,.17,.3),(1.-b)*n*.17);licht(c,vec3(1.,.87,.55)*b*n*.2);
}else if(u_art==9){ // Nordlicht
 vec2 q=v*vec2(u_gr.x/u_gr.y,1.);for(int i=0;i<3;i++){float I=float(i);float x=q.x*(1.5+I*.5)+I*3.1;float m=.70+I*.075+(n2(vec2(x*1.1+t*.06,I*4.+t*.03))-.5)*.26+sin(x*2.+t*.13)*.03;float y=v.y-m;float fa=.55+.45*n2(vec2(x*15.+sin(t*.2+x)*2.,t*.35+I));float s=smoothstep(-.02,.012,y)*exp(-max(y,0.)*(8.+I*2.));vec3 f=mix(mix(vec3(.3,.98,.7),vec3(.3,.8,1.),I*.45),vec3(.78,.42,1.),smoothstep(.02,.2,y));licht(c,f*s*fa*(.52-I*.1));}
 float z=t/9.,k=floor(z),w=fract(z)*9.;vec2 s0=vec2(.1+.55*h1(k),.04+.14*h1(k+4.))*u_gr,r=normalize(vec2(1.,.36));vec2 s=p-s0-r*w*u_gr.x*.8;float X=dot(s,r),Y=abs(dot(s,vec2(-r.y,r.x)));if(w<1.)licht(c,vec3(1.,.97,.86)*smoothstep(1.7,0.,Y)*smoothstep(-u_gr.x*.26,0.,X)*step(X,0.)*smoothstep(1.,.5,w));
}else if(u_art==11){ // Geisternebel mit kleinen Gespenstern
 float n=fb(vec2(p.x/150.-t*.07,p.y/70.+sin(t*.1)));drauf(c,vec3(.8,.72,.96),smoothstep(.38,.8,n)*smoothstep(.45,.95,p.y/u_gr.y)*.4);
 for(int i=0;i<3;i++){float I=float(i);float s=15.+5.*h1(I+2.);vec2 m=vec2(mod(h1(I)*u_gr.x+t*(9.+I*4.),u_gr.x+90.)-45.,u_gr.y*(.2+.17*I)+sin(t*.9+I*2.)*14.);vec2 f=(p-m)/s;if(abs(f.x)>1.6||abs(f.y)>2.)continue;float w=.12*sin(f.x*9.+t*4.);float d=max(f.y>0.?abs(f.x)-.8:length(f)-.8,f.y-.95-w);drauf(c,BRAUN,smoothstep(.1,.02,d-.1)*.4);drauf(c,vec3(.99,.97,1.),smoothstep(.05,-.05,d)*.85);float a=length((vec2(abs(f.x),f.y)-vec2(.27,-.08))*vec2(1.,.7))-.09;drauf(c,vec3(.3,.2,.33),smoothstep(.04,-.04,a));drauf(c,vec3(1.,.62,.66),smoothstep(.16,.05,length(vec2(abs(f.x)-.5,f.y-.14)))*.6);}
}else if(u_art==12){ // Regentropfen auf der Scheibe
 for(int l=0;l<2;l++){float L=float(l),g=74.-L*26.;vec2 q=p+vec2(L*31.,0.);float s=floor(q.x/g);float ho=g*2.2;float y=q.y-t*(L<.5?20.+14.*h1(s):0.)-h1(s+3.)*400.;vec2 id=vec2(s,floor(y/ho));vec2 h=h22(id+L*6.);if(h.x>.62)continue;float z=L<.5?1.:smoothstep(0.,.25,fract(t*.09+h.y))*smoothstep(1.,.8,fract(t*.09+h.y));vec2 f=vec2((fract(q.x/g)-.5)*g+sin(y*.05)*3.-(h.y-.5)*g*.3,(fract(y/ho)-.5)*ho);float r=(L<.5?6.5:3.6)*(.7+.6*h.y)*z;if(r<.6)continue;vec2 k=f*vec2(1.,f.y<0.?.62:1.)/r;float d=length(k);if(L<.5)drauf(c,vec3(.93,.97,1.),smoothstep(2.2,.5,abs(f.x))*smoothstep(-ho*.42,-2.,f.y)*step(f.y,0.)*.2);drauf(c,mix(vec3(.55,.68,.84),vec3(.95,.99,1.),smoothstep(-.6,.8,k.y)),smoothstep(1.05,.92,d)*.55);drauf(c,vec3(1.),smoothstep(.34,.16,length(k-vec2(-.32,-.35)))*.9);}
}else if(u_art==13){ // Goldstaub im Sonnenstrahl
 float s=p.x*.8+p.y*.45,b=smoothstep(.45,.8,fb(vec2(s/110.+t*.02,t*.05)))*smoothstep(1.,.1,p.y/u_gr.y);licht(c,vec3(1.,.86,.55)*b*.24);for(int l=0;l<2;l++){float L=float(l),g=62.-L*16.;vec2 q=p+vec2(-t*5.,t*(5.+L*3.)+L*20.);vec2 id=floor(q/g),h=h22(id+L);if(h2(id+4.)>.5)continue;vec2 f=(fract(q/g)-.5)*g-(h-.5)*g*.7;float tw=pow(.5+.5*sin(t*1.6+h.x*30.),3.);licht(c,vec3(1.,.9,.6)*tw*(exp(-dot(f,f)/16.)+exp(-abs(f.x*f.y)*1.1-length(f)*.4)*.7));}
}else if(u_art==14){ // Bunte Lichter, weich und groß
 for(int l=0;l<2;l++){float L=float(l),g=150.-L*50.;vec2 q=p+vec2(sin(t*.2+L)*20.,t*(5.+L*4.));vec2 id=floor(q/g),h=h22(id+L*3.);if(h2(id+6.)>.55)continue;vec2 f=(fract(q/g)-.5)*g-(h-.5)*g*.4;float r=g*(.1+.11*h.y),d=length(f);float an=.45+.55*sin(t*(.6+h.x)+h.y*9.);drauf(c,pastell(floor(h.x*5.)/5.+.02),(smoothstep(r,r-3.,d)*.24+smoothstep(3.,.5,abs(d-r+2.))*.3)*an);}
}
o=c*u_da;}`;
  // ---------- Funken: neun Arten, bis zu fünf gleichzeitig ----------
  const FUNKEN = KOPF + `uniform vec4 u_f[5];uniform float u_g[5];
void teil(inout vec4 c,float d,float s,vec3 f,float a){float k=1./s;drauf(c,BRAUN,smoothstep(k,-k,d-.16)*a);drauf(c,f,smoothstep(k,-k,d)*a);}
void main(){vec2 p=vec2(v.x,1.-v.y)*u_gr;vec4 c=vec4(0.);
for(int e=0;e<5;e++){float t=u_f[e].z;int k=int(u_f[e].w+.5);if(k==0||t<0.||t>1.)continue;float G=u_g[e];vec2 q=(p-u_f[e].xy)/G;float weg=1.-pow(1.-t,3.),aus=smoothstep(1.,.62,t),R=length(q);float W=float(e)*13.+floor(u_f[e].x);
 if(k==3){ // Regenbogenwelle
  float r=weg*4.2,d=(R-r)/.42;if(abs(d)<1.){float a=(1.-d*d)*aus;drauf(c,pastell(d*.45+atan(q.y,q.x)*.16+.2),a*.55);licht(c,vec3(1.)*smoothstep(.25,.0,abs(d+.35))*a*.8);}
  if(R>4.8)continue;}
 else if(k==7){ // Wasserringe
  for(int i=0;i<3;i++){float I=float(i),z=clamp(t*1.5-I*.2,0.,1.);float d=abs(length(q*vec2(1.,1.5))-z*1.7)*G;drauf(c,vec3(.93,.99,1.),smoothstep(3.4,.6,d)*(1.-z)*step(.001,z));}}
 else if(k==5){ // Pfotenstempel
  float s=.55+.25*(1.-exp(-t*14.)*cos(t*30.));vec2 f=dreh(-.25)*q/s;if(R<1.4)teil(c,pfote(f),G*s*.8,vec3(1.,.68,.66),aus);}
 if(R>3.6)continue;int n=k==5||k==7?6:k==3?10:12;
 for(int i=0;i<12;i++){if(i>=n)break;float I=float(i),h=h1(I+W),h3=h1(I*3.7+W+5.),w=(I+h*.7)/float(n)*6.2832;vec2 m;float s,a=aus;
  if(k==1){m=vec2((h-.5)*2.4+sin(t*6.+I)*.1,-weg*(.5+h3*2.2)+.25);s=.16+.13*h3;s*=smoothstep(0.,.15,t-.02*I);if(s<.02)continue;vec2 f=dreh((h-.5)*.7)*(q-m)/s;if(dot(f,f)<4.)teil(c,herz(f/1.25),G*s,mix(vec3(1.,.56,.6),vec3(1.,.76,.77),h3),a);}
  else if(k==4){m=vec2(cos(w),sin(w))*weg*(.7+1.2*h3)+vec2(0.,t*t*1.5);vec2 f=dreh(t*9.*(h-.5)+w)*(q-m)/.13;f.y-=clamp(f.y,-.75,.75);if(dot(f,f)<4.)teil(c,length(f)-.42,G*.13,pastell(floor(h*6.)/6.),a);}
  else if(k==6){m=vec2(cos(w),sin(w)*.8)*weg*(.5+.9*h3);vec2 f=(q-m)/(.24*(.4+.6*h));float z=max(0.,1.-sqrt(abs(f.x))-sqrt(abs(f.y)))*1.6*sin(min(1.,t*1.3+h*.3)*3.14);drauf(c,mix(vec3(1.,.72,.25),vec3(1.,.95,.7),smoothstep(.2,1.,z)),smoothstep(0.,.35,z));}
  else if(k==8){m=vec2((h-.5)*2.6,-1.5+weg*.2+t*t*(2.+h3*2.4)+h3*.3);vec2 f=dreh(t*8.*(h-.5)+w)*(q-m)/.14;f.x/=.3+.7*abs(cos(t*11.+I));float d=max(abs(f.x)-.62,abs(f.y)-.95);if(dot(f,f)<5.)teil(c,d,G*.14,pastell(floor(h3*6.)/6.),a);}
  else if(k==9){m=vec2((h-.5)*1.8+sin(t*3.+I)*.14,.3-weg*(.7+1.6*h3));s=.09+.12*h;vec2 f=(q-m)/s;float d=length(f);if(d<1.2){drauf(c,pastell(d+h+f.y*.4),smoothstep(.4,1.,d)*smoothstep(1.06,.94,d)*a*.8);drauf(c,vec3(1.),smoothstep(.3,.1,length(f+vec2(.35,.4)))*a);}}
  else{float r=weg*(1.+.9*h3)*(k==3?1.6:1.);m=vec2(cos(w),sin(w))*r;s=(k==5||k==7?.09:.15)+.1*h;s*=1.-t*.35;vec2 f=dreh(t*5.*(h-.5)+w)*(q-m)/s;if(k==7){float d=length(q-m-vec2(0.,-.5*t+t*t*1.6))/s;drauf(c,vec3(.9,.98,1.),smoothstep(1.,.7,d)*a);}else if(dot(f,f)<3.)teil(c,stern(f),G*s*.8,mix(vec3(1.,.83,.4),vec3(1.,.93,.7),h3),a);}
 }}
o=c;}`;
  const VS = `#version 300 es
in vec2 p;out vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
  class Ebene {
    constructor(fs, name) { this.fs = fs; this.cv = Object.assign(document.createElement("canvas"), { className: "zauber " + name }); this.cv.setAttribute("aria-hidden", "true"); this.cv.addEventListener("webglcontextlost", e => { e.preventDefault(); this.p = null; this.tot = true }); this.cv.addEventListener("webglcontextrestored", () => { this.tot = false }) }
    baue() {
      const g = this.g ??= this.cv.getContext("webgl2", { alpha: true, antialias: false, depth: false, powerPreference: "low-power" }); if (!g) return this.tot = true;
      const m = (a, s) => { const q = g.createShader(a); g.shaderSource(q, s); g.compileShader(q); return q }, p = g.createProgram(), a = m(g.VERTEX_SHADER, VS), b = m(g.FRAGMENT_SHADER, this.fs); g.attachShader(p, a); g.attachShader(p, b); g.linkProgram(p);
      if (!g.getProgramParameter(p, g.LINK_STATUS)) { console.warn("Zauber:", g.getShaderInfoLog(b) || g.getProgramInfoLog(p)); return this.tot = true }
      g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); const l = g.getAttribLocation(p, "p"); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0); this.p = p; this.u = {};
    }
    ort(n) { return this.u[n] ??= this.g.getUniformLocation(this.p, n) }
    mal(schaerfe, setz) { if (this.tot) return; if (!this.p) { this.baue(); if (this.tot) return } const c = this.cv, w = c.clientWidth, h = c.clientHeight, g = this.g; if (!w || !h) return; const W = Math.round(w * schaerfe), H = Math.round(h * schaerfe); if (c.width !== W || c.height !== H) { c.width = W; c.height = H } g.viewport(0, 0, W, H); g.uniform2f(this.ort("u_gr"), w, h); setz(g, n => this.ort(n)); g.drawArrays(g.TRIANGLES, 0, 3); this.leer = false }
    wisch() { if (this.leer || !this.p) return; this.g.clearColor(0, 0, 0, 0); this.g.clear(this.g.COLOR_BUFFER_BIT); this.leer = true }
  }
  // ---------- Was in welchem Spiel passiert ----------
  // art(): Nummer der Stimmung (0 = keine). platz(cv): wohin die Ebene gehört. klang: Ton -> [Funkenart, Größe, Dauer, "mitte"?]
  const abends = () => { const h = new Date().getHours(); return h >= 18 || h < 6 };
  const hinter = (ziel, css) => cv => { const z = $(ziel); if (z && z.nextSibling !== cv) { z.after(cv); cv.style.cssText = css } }, VOLL = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;";
  const SPIELE = {
    mellopurr: {
      dampf: [.175, .315, .42],
      platz: hinter("#app>.dunkel", VOLL + "z-index:1"),
      art: () => { const a = $("#app"); if (!a || $(".blatt,.schirm,.minispiel")) return 0; const r = $("[data-raum][aria-current]")?.dataset.raum; if (a.classList.contains("nacht")) return 4; return { bad: 1, kueche: 3, draussen: abends() ? 4 : 2, spiel: 14, schlaf: abends() ? 4 : 0 }[r] ?? 0 },
      klang: { herz: [1, 58, 1.5], schnurr: [1, 58, 1.7], jubel: [3, 95, 1.5, 1], garn: [6, 60, .9], kauf: [2, 62, 1.1], schaum: [9, 54, 1.2], wasser: [7, 52, 1], pop: [5, 40, .9], fang: [2, 46, .8] }
    },
    lullabahn: { platz: cv => { const l = $("#land"); if (!l) return; if (l.nextSibling !== cv) l.after(cv); const s = l.getAttribute("style") || "position:absolute;inset:0;width:100%;height:100%"; if (cv.dataset.s !== s) { cv.dataset.s = s; cv.style.cssText = s + ";position:absolute;pointer-events:none" } cv.style.opacity = l.classList.contains("tunnel") ? 0 : 1 }, art: () => ({ nacht: 9, daemmer: 9 }[document.body.dataset.st] ?? 0), scharf: .75,
      klang: { stern: [2, 60, 1.1], treffer: [6, 60, .9], zutat: [2, 56, 1], kissen: [1, 50, 1.3], glas: [6, 54, .9], giess: [7, 40, .9] } },
    plumpurri: { platz: hinter("#cafe", VOLL + "z-index:0"), art: () => { const a = $("#app"), b = $("#blatt"); if (!a || b && !b.hidden) return 0; return a.classList.contains("garten") ? (abends() ? 4 : 2) : a.classList.contains("titel") ? 10 : abends() ? 13 : 3 }, dampf: [.52, .3, .7],
      klang: { fach: [4, 56, 1], leg: [6, 44, .7], sieg: [3, 90, 1.5, 1], geschenk: [8, 100, 1.7, 1], kicher: [1, 54, 1.4] } },
    dozy: { platz: cv => { const z = $("#zauberplatz"); if (z && cv.parentNode !== z) { z.append(cv); cv.style.cssText = VOLL } }, art: () => window.DozyStimmung ?? 0,
      klang: { fach: [2, 66, 1.1], sieg: [3, 100, 1.7, 1], geschenk: [8, 100, 1.7, 1], wirbel: [6, 90, 1, 1], kicher: [1, 54, 1.3] } },
    marmelino: { platz: hinter("#bild", VOLL), art: () => 13, daempf: .75, klang: { fest: [8, 105, 1.9, 1], kling: [6, 58, .9], besser: [2, 62, 1.1], geld: [6, 40, .7], bau: [3, 90, 1.4, 1], plopp: [5, 40, .9] } },
    drakelia: { klang: { sieg: [8, 110, 1.9, 1], ruf: [1, 60, 1.4] } },
    fluffinia: { klang: { stern: [2, 90, 1.3, 1], froh: [1, 62, 1.5, 1], platsch: [7, 60, 1, 1], muenze: [6, 54, .9, 1] } }
  };
  const Z = SPIELE[SPIEL]; if (!Z) return;
  const still = matchMedia("(prefers-reduced-motion:reduce)"), ruhig = () => still.matches || document.body.classList.contains("ruhig") || document.documentElement.classList.contains("ruhig") || $("#app")?.classList.contains("ruhig");
  const st = Z.art && new Ebene(STIMMUNG, "stimmung"), fu = new Ebene(FUNKEN, "funken"); fu.cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:40";
  let finger = null; addEventListener("pointerdown", e => finger = [e.clientX, e.clientY, performance.now()], true); addEventListener("pointermove", e => { if (e.buttons) finger = [e.clientX, e.clientY, performance.now()] }, true);
  const f = Array.from({ length: 5 }, () => [0, 0, 0, 0, 1, 1]); let nr = 0; const zuletzt = {};
  function funke(name) { const q = Z.klang[name], j = performance.now(); if (!q || ruhig() || document.hidden || j - (zuletzt[name] ?? -1e9) < 280) return; zuletzt[name] = j; const nah = finger && j - finger[2] < 1500, m = q[3] || !nah; const w = Math.min(innerWidth, 520) / 390; f[nr = (nr + 1) % 5] = [m ? innerWidth / 2 : finger[0], m ? innerHeight * .44 : finger[1], j, q[0], q[2] * 1000, q[1] * w]; if (!fu.cv.isConnected) document.body.append(fu.cv) }
  // Die Funken hören auf die Töne, die das Spiel ohnehin spielt
  const lausche = (o, k) => { if (!o || typeof o[k] !== "function") return; const alt = o[k]; o[k] = function (n, ...r) { try { funke(n) } catch { } return alt.call(this, n, ...r) } };
  try { if (typeof Musik !== "undefined") lausche(Musik, "klang"); else if (typeof Ton !== "undefined") lausche(Ton, "spiel"); else if (SPIEL === "marmelino" || SPIEL === "drakelia") import("./ton.js").then(m => lausche(m.Ton, "spiel")).catch(() => { }) } catch { }
  addEventListener("zauber", e => funke(e.detail));
  let art = 0, da = 0, vor = 0, mess = 0, traege = 0, takt = 33;
  function lauf(j) {
    requestAnimationFrame(lauf); if (document.hidden) return; const dt = j - vor; if (dt < takt - 4) return; vor = j;
    // Wird das Gerät langsam, zeichnet die Stimmung seltener und ruht zuletzt ganz
    if (dt < 400 && st && art) { mess += (dt - mess) * .05; traege = mess > takt * 2 ? traege + 1 : 0; if (traege > 90) { traege = 0; mess = 0; if (takt < 50) takt = 60; else Z.aus = true } }
    if (st) { Z.platz(st.cv); const soll = ruhig() || Z.aus ? 0 : Z.art(), s = Math.min(.1, dt / 1000); if (soll !== art) { da -= s * 2; if (da <= 0) { da = 0; art = soll } } else da = Math.min(1, da + s * .9); if (art && da > 0) st.mal(Z.scharf ?? .8, (g, o) => { g.uniform1f(o("u_t"), j / 1000 % 3600); g.uniform1i(o("u_art"), art); g.uniform1f(o("u_da"), da * (Z.daempf ?? 1)); g.uniform3fv(o("u_ort"), Z.dampf ?? [.5, .62, 1]) }); else st.wisch() }
    const an = f.some(x => x[3] && j - x[2] < x[4]); if (an) fu.mal(Math.min(1.5, devicePixelRatio || 1), (g, o) => { g.uniform1f(o("u_t"), j / 1000 % 3600); g.uniform4fv(o("u_f"), f.flatMap(x => [x[0], x[1], (j - x[2]) / x[4], x[3] && j - x[2] < x[4] ? x[3] : 0])); g.uniform1fv(o("u_g"), f.map(x => x[5])) }); else fu.wisch()
  }
  requestAnimationFrame(lauf);
  window.Zauber = { funke, probe: { st, fu, setz(a) { Z.art = () => a }, get art() { return art }, f, malNur(a, t, g) { st.mal(1, (gl, o) => { gl.uniform1f(o("u_t"), t); gl.uniform1i(o("u_art"), a); gl.uniform1f(o("u_da"), 1); gl.uniform3f(o("u_ort"), .5, .62, 1) }) } } };
})();
