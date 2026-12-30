/* ================= HAREKET MOTORU =================
   Gövde yaylarla, bacaklar iki kemikle, kuyruk zincirle hareket eder. Senaryolar sırayla yürüyen işlevlerdir (function*). */
let DT=.01,DON=0,I=null;
const kis=(v,a,b)=>Math.max(a,Math.min(b,v)),ara=(a,b,k)=>a+(b-a)*k,yum=k=>k*k*(3-2*k),OL=()=>S()*A.ol,BOY=()=>38+A.bac,YCK=()=>1380*S();
const B={h:36,pit:0,sq:0,bx:0,by:0,br:0,kul:0,atk:.2,agz:0,ac:0,don:1,eg:0,jel:0,lid:1,f:[0,1,2,3].map(()=>({x:0,y:0})),kuy:[]};
const yay=(k,h,s,d)=>{const v=B['v'+k]||0,n=v+((h-B[k])*s-v*d)*DT;B['v'+k]=n;B[k]+=n*DT};
const KUY={keci:{n:0},panda:{n:0},kedi:{n:13,l:4.9,a:2.75,d:.155,w:.1},tilki:{n:9,l:5,a:2.8,d:.1,w:.1},ejder:{n:11,l:6.2,a:2.72,d:.085,w:.09}};
const KALCA=[[-17,6],[13,6],[-15,8],[17,8]];
function dondur(a,b,k){const c=Math.cos(k),s=Math.sin(k);return[a*c-b*s,a*s+b*c]}
/* pozun hedefi: p.mod ve hız belirler */
function pozla(){const s=OL(),H0=BOY(),v=Math.abs(p.vx),hz=p.hava?0:v/s,m=p.asili?'tut':p.mod;let eg=0,h=H0,pit=0,bx=0,by=0,br=0,ac=0,ck=95,sn=14,F=[[-20,0],[12,0],[-14,0],[18,0]],gov=null;
 const ax=((p.vx-(p.ovx||0))/DT)*(p.yon)/s;p.ovx=p.vx;p.sax=ara(p.sax||0,kis(ax,-1500,1500),Math.min(1,DT*10));
 if(p.hava&&m!=='ucus'&&m!=='tut'){const u=kis(p.vy/(540*S()),-1,1);if(!p.serb)pit=kis(Math.atan2(p.vy,Math.max(v,150*S()))*.72,-1.05,.85);
  gov=u<0?[[-26-4*-u,17-4*u],[13,10],[-22-4*-u,19],[18,11]]:[[-13,13],[19+7*u,20+3*u],[-8,14],[24+7*u,20+3*u]];if(p.kafaIn)gov=[[-28,14],[6,16],[-24,17],[10,17]];ck=80;sn=12;by+=u*5;h=H0;eg=u<0?-3.4:2.2}
 else if(m==='ucus'){pit=p.ucPit||0;gov=[[-24,15+Math.sin(p.fl)*2.5],[10,20-Math.sin(p.fl)*2],[-18,18+Math.sin(p.fl+.4)*2.5],[16,19-Math.sin(p.fl+.4)*2]];ac=1}
 else if(m==='tut'){pit=-.95+(p.sal||0)*.5;const w=p.sal||0;gov=[[-18-w*9,19],[13-w*8,21+Math.sin(t*9)*2],[-13-w*9,21],[18-w*8,20-Math.sin(t*9)*2]];by=5}
 else if(m==='otur'){eg=2.6;h=H0-13;pit=-.62;F=[[-1,0],[14,0],[-6,0],[18,0]];by=3}
 else if(m==='uyu'){eg=2;h=17;F=[[-12,0],[25,0],[-7,0],[29,0]];by=23;bx=8;br=.1;h+=Math.sin(t*1.7)*1.1}
 else if(m==='comel'){eg=3.2;h=H0-12;pit=p.yat||0;by=6;bx=2;F=[[-21,0],[14,0],[-15,0],[20,0]];if(p.kip)pit+=Math.sin(t*24)*.05,F[0][1]=Math.max(0,Math.sin(t*24))*2,F[2][1]=Math.max(0,-Math.sin(t*24))*2}
 else if(m==='esne'){eg=4;h=H0-7;pit=.4;F=[[-20,0],[28,0],[-14,0],[33,0]];by=6;bx=3}
 else if(m==='dik'){h=H0+9-(p.cok||0);pit=-1.2;F=[[-6,0],[22,H0+4],[5,0],[24,H0]];ck=150}
 else if(m==='top'){h=28;gov=[[-9,17],[8,18],[-3,19],[13,17]];bx=-13;by=15;if(p.serb&&I){const e=I.bas[1]+B.h+21;if(e>28)h=e;ck=900;sn=50}}
 else if(hz>7){const k=yum(kis(hz/330,0,1)),sl=ara(36,150,k),du=ara(.62,.36,k),kl=ara(7.5,17,k),of=k<.42?[0,.25,.5,.75]:[0,.52,.13,.65];p.ph=(p.ph||0)+v*DT/(sl*s);const yp=sl*du/2;
  F=F.map((q,i)=>{const f=(p.ph+of[i])%1;if(f<du)return[q[0]+yp*(1-2*f/du),0];const u=(f-du)/(1-du);return[q[0]+yp*(-1+2*yum(u)),Math.sin(3.1416*Math.pow(u,.8))*kl]});
  const w=6.2832*p.ph;h+=k>.42?Math.sin(w-.6)*6.5*k:-Math.cos(w*2)*1.5;pit+=k>.42?Math.sin(w+.7)*.17*k:Math.sin(w)*.02;by+=k>.42?-Math.sin(w-1.4)*4*k:Math.sin(w*2-.7)*1.9;bx+=Math.sin(w*2)*1.1;h-=k*3;eg=k>.42?Math.sin(w+.3)*4.6*k:Math.sin(w*2)*.7;ck=k>.42?230:150;sn=k>.42?20:17}
 else{h+=Math.sin(t*2.3)*.7;F.forEach((q,i)=>{if(Math.abs(B.f[i].x-q[0])>2.5)q[1]=5})}
 if(!p.hava&&!p.serb)pit+=kis(-p.sax*.00026,-.3,.3);
 if(p.kafaIn){by+=13;bx+=9;br+=.5}if(p.ye)by+=p.ye;if(p.yb)bx+=p.yb;if(p.yr)br+=p.yr;if(p.silk)br+=Math.sin(t*31)*.26;if(m==='sers'||p.sers)br+=Math.sin(t*5)*.2,bx+=Math.cos(t*5)*3;
 if(p.bak&&I&&!p.kafaIn){const d=kis((p.bak[1]-(p.y-70*s))/520,-.45,.4);br+=d*.5;by+=d*7}
 yay('h',h,ck,sn);if(B.h<15){B.h=15;B.vh=Math.abs(B.vh||0)*.2}if(p.serb){B.vpit=0}else yay('pit',pit,p.hava?85:ck*.75,p.hava?13:sn);yay('eg',eg,85,8.5);yay('jel',0,150,6.5);B.vjel+=kis(((B.vh||0)-(p.ovh||0))*.0016+(p.vy-(p.ovv||0))*.00022/S(),-.5,.5);p.ovh=B.vh||0;p.ovv=p.vy;
 yay('sq',(p.sqT||0)+(p.hava&&m!=='ucus'?-kis(Math.abs(p.vy)/(7600*S()),0,.12):0),170,10.5);yay('bx',bx,85,11);yay('by',by,80,9);yay('br',br,p.silk?190:62,p.silk?8:10);yay('agz',p.agz||0,300,26);yay('ac',p.acH??ac,60,12);
 yay('lid',p.lid??1,420,36);yay('kul',kis(-p.vy/S()*.0011*(p.hava?1:0)+hz*.0016+(p.kulH||0),-.85,.75),95,5.5);yay('atk',kis(.14+hz*.0034+(p.hava?v/s*.0022-p.vy/S()*.0007:0),-.9,1.5),42,4.2);
 if(Math.random()<DT*.35)B.vkul+=R(-9,9);
 if(gov)F=gov.map(q=>{const[a,b]=dondur(q[0],q[1],B.pit);return[a,B.h-b]});
 if(p.kol)F[3]=p.kol;if(p.kol2)F[1]=p.kol2;
 const hiz=Math.min(1,DT*(gov?11:hz>7?75:8.5));B.f.forEach((f,i)=>{const e=Math.min(1,(p.kol&&i===3||p.kol2&&i===1)?DT*17:hiz);f.x+=(F[i][0]-f.x)*e;f.y+=((gov||p.serb?F[i][1]:Math.max(0,F[i][1]))-f.y)*e});
 B.don+=kis((p.yon-B.don)*DT*8,-DT*5.2,DT*5.2);iskelet();kuyrukSal()}
function iskelet(){const s=OL(),g=(a,b)=>{const[u,v]=dondur(a,b,B.pit);return[u,v-B.h]},ej=TR==='ejder',kf=p.serb?1:.38,kp=B.pit*kf,n=g(ej?20:19,ej?-10:-9),[a,b]=dondur(ej?9:5,ej?-27:-20,kp),[bx,by]=p.serb?dondur(B.bx,B.by,B.pit):[B.bx,B.by],bas=[n[0]+a+bx,n[1]+b+by],rot=kp*.75+B.br,dn=B.don;
 I={g,n,bas,rot,dn,s,kalca:KALCA.map(q=>g(...q)),w:(u,v)=>[p.x+u*dn*s,p.y+v*s]};const[c,d]=dondur(3*A.bas,12*A.bas,rot);I.agiz=I.w(bas[0]+c,bas[1]+d)}
function kuyrukSal(){const Q=KUY[TR];if(!Q.n){B.kuy=[];return}const s=I.s,k=p.mod==='uyu'?.02:Q.w*(p.sev>0?2.1:1),[ax,ay]=I.w(...I.g(-26,-3)),y=B.kuy,L=Q.l*s;if(y.length!==Q.n){B.kuy=Array.from({length:Q.n},(_,i)=>[ax-p.yon*L*(i+1),ay]);return}
 let u=ax,v=ay;const yer=p.hava||p.serb||p.gom?1e9:p.y-4*s;for(let i=0;i<Q.n;i++){const a=Q.a+Q.d*i*(p.mod==='uyu'?.1:1)+B.pit*(p.serb?1:.55)+Math.sin(t*(p.sev>0?13:3.1)-i*.42)*k*(1+i*.12)+(p.mod==='uyu'?.2:0),q=y[i],hx=u+Math.cos(a)*L*p.yon,hy=v+Math.sin(a)*L,e=1-Math.exp(-DT*(23-i*1.2));
  q[0]+=(hx-q[0])*e;q[1]=Math.min(yer,q[1]+(hy-q[1])*e);const m=Math.hypot(q[0]-u,q[1]-v)||1;q[0]=u+(q[0]-u)/m*L;q[1]=v+(q[1]-v)/m*L;u=q[0];v=q[1]}}

/* ---- temel davranışlar ---- */
function*bekle(s){let k=0;while(k<s){k+=DT;yield}}
function*boyunca(s,f){let k=0;while(k<s){k+=DT;f(Math.min(1,k/s),k);yield}}
function*don(y){if(p.yon===y)return;p.bak=[p.x+y*150,p.y-50];yield*bekle(.12);p.yon=y;B.vh=70;yield*bekle(.34);p.bak=null}
function kon(vy,y){p.hava=false;p.serb=false;p.yer=y;p.y=y.y;B.vh=-kis(vy/S()*.3,45,230);B.vsq=kis(vy/S()*.0042,.4,2.4);B.veg=(B.veg||0)+kis(vy/S()*.09,10,70);B.vby=(B.vby||0)+vy/S()*.13;B.vpit=(B.vpit||0)+1.1;if(y.i)y.i.s=1.3;for(let i=0;i<kis(vy/S()/90,2,9);i++)toz.push({x:p.x+R(-20,20)*S(),y:y.y-2,vx:R(-90,90),vy:-R(10,60),o:.7})}
function*git(hx,hiz=50){hx=kis(hx,46,W-46);if(Math.abs(hx-p.x)<5)return;const y=hx>p.x?1:-1;yield*don(y);p.mod='dur';hiz*=S();const iv=Math.max(85*S(),hiz*1.7);for(let k=0;(hx-p.x)*y>1.5&&k<14;k+=DT){const kal=(hx-p.x)*y,hv=Math.min(hiz,Math.sqrt(2*iv*kal*.8)+7);p.vx+=kis(hv*y-p.vx,-iv*DT,iv*DT);p.x+=p.vx*DT;yield}p.vx=0}
function*havada(f){for(let k=0;k<4;k+=DT){yield;p.vy+=YCK()*DT;p.x=kis(p.x+p.vx*DT,40,W-40);p.y+=p.vy*DT;if(f())return}}
function*zipla(x1,y1,yr,o={}){const s=S(),g=YCK();yield*don(x1>=p.x?1:-1);p.mod='comel';p.yat=y1<p.y-30?-.24:.12;p.sqT=.06;p.bak=[x1,y1];p.kulH=.25;if(o.kip)p.kip=1;yield*bekle(o.bek??.4);p.kip=0;p.kulH=0;p.sqT=0;
 const tep=Math.min(p.y,y1)-(o.tep??30*s),vy=-Math.sqrt(2*g*(p.y-tep)),T=-vy/g+Math.sqrt(2*(y1-tep)/g);p.mod='dur';p.vy=vy;p.vx=(x1-p.x)/T;p.hava=true;p.yer=null;B.vby=110;B.vh=160;B.vsq=-2.4;for(let i=0;i<4;i++)toz.push({x:p.x-p.yon*18*s,y:p.y-2,vx:-p.yon*R(30,110),vy:-R(10,60),o:.6});
 if(o.serb)p.serb=true;yield*havada(()=>{if(p.serb)B.pit=ara(B.pit,Math.atan2(p.vy,Math.abs(p.vx)+1),Math.min(1,DT*(p.vy<0?14:9)));return p.vy>0&&p.y>=y1});if(o.serb)return;p.x=x1;const v=p.vy;p.vy=0;kon(v,yr);const u=p.vx;p.vx=0;p.bak=null;B.vbx=kis(Math.abs(u)*.25,0,90);yield*bekle(.5)}
function*yere(){if(p.yer&&p.yer.z)return;const y=p.x<130?1:p.x>W-130?-1:p.x<W*.35?1:p.x>W*.65?-1:sec([-1,1]);p.mod='dur';yield*don(y);p.ye=9;p.yb=5;yield*bekle(.45);p.ye=p.yb=0;yield*zipla(kis(p.x+y*R(100,150)*S(),60,W-60),ZEMIN,yer[0],{tep:22*S()})}
function*silkin(){p.silk=1;p.kulH=-.2;yield*bekle(.6);p.silk=0;p.kulH=0;yield*bekle(.15)}
function*otur(s){p.mod='otur';yield*bekle(s)}

/* ---- tırmanma: basamak basamak ---- */
const ERIM=()=>[330*S(),310*S()];
function yolBul(h){const[ex,ey]=ERIM(),bas0=Math.max(0,yer.indexOf(p.yer)),gel=new Map([[bas0,-1]]),k=[bas0];while(k.length){const i=k.shift(),a=yer[i];if(yer[i]===h){const y=[];for(let j=i;j!==bas0;j=gel.get(j))y.unshift(yer[j]);return y}yer.forEach((b,j)=>{if(gel.has(j)||j===0)return;const dx=a.z?0:Math.max(0,Math.max(a.x,b.x)-Math.min(a.x+a.w,b.x+b.w))+30;if(a.y-b.y<=ey&&dx<=ex){gel.set(j,i);k.push(j)}})}return null}
/* h basamağına basamak basamak çıkar; yolda basamak kaybolursa bırakır */
function*cikS(h){for(const y of yolBul(h)||[]){if(!yer.includes(y))return;const m=y.w<150?y.x+y.w/2:kis(p.x,y.x+44,y.x+y.w-44);if(p.yer.z){const sg=m<150?1:m>W-150?-1:p.x>m?1:-1;yield*git(m+sg*105*S(),125);yield*bekle(.12)}else if(p.yer.w>150)yield*git(kis(m,p.yer.x+30,p.yer.x+p.yer.w-30),80);yield*zipla(m,y.y,y)}}
function*tirmanS(){yas(kendi());const l=yer.filter(y=>!y.z&&y!==p.yer&&yolBul(y)?.length);if(!l.length)return yield*yere();yield*cikS(sec(l));
 p.mod='dur';p.bak=[p.x+p.yon*200,p.y-120];yield*bekle(.9);p.bak=null;p.sev=.9;yield*otur(R(1.4,2.6));kazan(4)}
function*gezS(){yas(kendi());yield*git(R(60,W-60),Math.random()<.3?105:48);p.bak=[p.x+R(-200,200),p.y-R(0,260)];yield*bekle(R(.5,1.6));p.bak=null}
function*esneS(){p.mod='esne';p.agz=.9;yield*bekle(1.1);p.agz=0;yield*bekle(.3);p.mod='dur';yield*silkin()}

/* ---- keçi: toslama ---- */
function*toslaS(){yas('genc');yield*yere();const s=S(),l=[...ikon,pencere].filter(h=>ZEMIN-(h.y+Math.min(h.h,70)*.55)<370*s),h=sec(l.length?l:[pencere]),sol=h.x+h.w/2<W/2,k=sol?-1:1,ol=OL(),hy=Math.min(ZEMIN,h.y+Math.min(h.h,70)*.55+48*ol),hedefX=(sol?h.x+h.w:h.x)-k*36*ol,yuk=ZEMIN-hy,g=YCK(),vx=430*s,v0=yuk>12?Math.sqrt(2*g*(yuk+12*s)):0,T=v0?(v0-Math.sqrt(2*g*12*s))/g:0;
 const uz=vx*T+200*s,bx0=kis(hedefX-k*uz,50,W-50);yield*git(bx0,140);yield*don(k);p.bak=[h.x+h.w/2,h.y];yield*bekle(.35);p.bak=null;p.kafaIn=1;p.mod='comel';p.yat=.1;p.kulH=.3;
 for(let i=0;i<3;i++)yield*boyunca(.34,q=>{p.kol=[18+(q<.35?12*q/.35:12-32*(q-.35)/.65),q<.35?9*Math.sin(q/.35*3.14):0];if(q>.4&&Math.random()<DT*40)toz.push({x:p.x+k*8*ol,y:ZEMIN-2,vx:-k*R(60,200),vy:-R(20,110),o:.8})});
 p.kol=null;const b=I.agiz;for(const q of[-1,1])duman.push({x:b[0],y:b[1],vx:k*R(30,70),vy:R(6,26),b:4*s,bu:12,o:.7,h:1.3,r:'255,250,240'});p.mod='dur';p.kulH=0;p.yat=0;
 for(let q=0;q<3&&(hedefX-p.x)*k>vx*T+vx*DT;q+=DT){p.vx+=kis(vx*k-p.vx,-1150*s*DT,1150*s*DT);p.x+=p.vx*DT;yield}
 if(v0){p.vx=vx*k;const kal=(hedefX-p.x)*k;p.vx=k*kal/T;p.vy=-v0;p.hava=true;p.yer=null;B.vsq=-2;yield*havada(()=>(p.x-hedefX)*k>=0)}
 /* çarpma */
 DON=.075;const at=h===pencere?.45:1;h.vx=k*620*at;h.vr=k*9.5*at;B.sq=-.02;B.vsq=5;const X=p.x+k*36*ol,Y=p.y-46*ol;yazi.push({x:X,y:Y-34,t:0,y0:sec(['TOS!','GÜM!','TAK!'])});for(let i=0;i<10;i++)toz.push({x:X,y:Y,vx:-k*R(30,260),vy:R(-260,60),o:1,yil:1});
 p.kafaIn=0;p.hava=true;p.vx=-k*165*s;p.vy=-250*s;p.serb=true;yield;yield*havada(()=>{B.pit+=(-.95-B.pit)*Math.min(1,DT*5);return p.vy>0&&p.y>=ZEMIN});const v=p.vy;p.vy=0;kon(v,yer[0]);
 for(let q=0;q<.5;q+=DT){p.vx*=1-DT*7;p.x=kis(p.x+p.vx*DT,46,W-46);p.mod='otur';yield}p.vx=0;p.sers=1;p.goz='sers';yield*bekle(1.7);p.sers=0;p.goz=null;p.mod='dur';yield*bekle(.2);yield*silkin();kazan(10)}

/* ---- kedi: yumak ---- */
function topKoy(){const k=p.x>W/2?1:-1;p.yu={x:W/2-k*W*.46,y:ZEMIN-120*S(),vx:k*R(330,420)*S(),vy:-60,a:0,iz:[]};return p.yu}
function topAdim(){const q=p.yu;if(!q||q.dur)return;q.vy+=1500*DT;q.x+=q.vx*DT;q.y+=q.vy*DT;q.a+=q.vx*DT/(11*S());const y=ZEMIN-11*S();if(q.y>y){q.y=y;q.vy=q.vy>90?-q.vy*.5:0;q.vx*=1-DT*1.5}if(q.x<22||q.x>W-22){q.x=kis(q.x,22,W-22);q.vx*=-.75}
 const l=q.iz[q.iz.length-1];if(!l||Math.hypot(l[0]-q.x,l[1]-q.y)>7)q.iz.push([q.x,q.y+7*S(),0]);if(q.iz.length>90)q.iz.shift();for(const z of q.iz){z[2]+=600*DT;z[1]=Math.min(ZEMIN-1,z[1]+z[2]*DT)}}
function*yumakS(){yas('genc');yield*yere();const q=topKoy(),s=S();p.mod='otur';for(let k=0;k<1.3&&Math.abs(q.x-p.x)>230*s;k+=DT){p.bak=[q.x,q.y];p.yon=q.x>p.x?1:-1;yield}
 for(let n=0;n<3;n++){p.yon=q.x>p.x?1:-1;p.mod='comel';p.yat=.06;p.kip=1;p.kulH=-.25;p.bak=[q.x,q.y];yield*bekle(.75);p.kip=0;p.kulH=0;
  if(n<2){const hx=kis(q.x-p.yon*20*s,50,W-50);if(Math.abs(hx-p.x)>90*s)yield*git(kis(q.x-p.yon*120*s,50,W-50),330);yield*zipla(kis(q.x,50,W-50),ZEMIN,yer[0],{bek:.16,tep:62*s});const k=p.x<W*.3?1:p.x>W*.7?-1:p.yon;q.vx=k*R(420,560)*s;q.vy=-R(260,420)*s;yield*bekle(.18);p.yon=k;
   for(let e=0;e<2.4;e+=DT){const u=q.x-p.x,y=u>0?1:-1;if(Math.abs(u)<58*OL()&&q.y>ZEMIN-60*s&&e>.35)break;p.yon=y;p.vx+=kis(y*330*s-p.vx,-1000*s*DT,1000*s*DT);p.x=kis(p.x+p.vx*DT,46,W-46);yield}p.vx=0;p.mod='dur';p.bak=[q.x,q.y];
   yield*boyunca(.16,z=>{p.kol=[20-6*z,14+22*z]});yield*boyunca(.12,z=>{p.kol=[14+26*z,36-26*z]});q.vx=p.yon*R(260,380)*s;q.vy=-R(120,300)*s;yield*boyunca(.2,()=>{});p.kol=null}
  else{yield*git(kis(q.x-p.yon*34*OL(),50,W-50),200);p.yon=q.x>p.x?1:-1;q.vx=0;q.dur=1;p.mod='uyu';p.goz='mutlu';p.bak=null;yield*bekle(.4);const[a,b]=I.w(41,-9);for(let e=0;e<.25;e+=DT){q.x=ara(q.x,a,DT*14);q.y=ara(q.y,b,DT*14);yield}kalpler(4);p.sev=2;yield*bekle(2.2);p.goz=null}}
 p.yu=null;p.mod='dur';yield*bekle(.3);kazan(10)}

/* ---- tilki: toprağa dalış ---- */
function*dalS(){yas('genc');yield*yere();const s=S(),ol=OL();if(p.x<W*.25||p.x>W*.75)yield*git(W*R(.35,.65),120);const k=p.x>W/2?-1:1;yield*don(k);const X=kis(p.x+k*190*s,90,W-90);
 p.bak=[X,ZEMIN+40];p.kulH=-.35;p.yr=.32;yield*bekle(.6);p.yr=-.28;yield*bekle(.55);p.yr=0;yield*git(p.x-k*16*s,40);p.yon=k;yield*zipla(X,ZEMIN,yer[0],{bek:.75,kip:1,tep:195*s,serb:1});
 p.bak=null;p.gom=1;p.kulH=0;p.vx=0;const v=p.vy;p.vy=0;for(let i=0;i<26;i++)toz.push({x:p.x+R(-14,14),y:ZEMIN-3,vx:R(-210,210),vy:-R(110,380),o:1.3,kar:1});p.y=ZEMIN-6*s;yield*boyunca(.16,q=>{p.y=ZEMIN+ara(-6,66,1-(1-q)*(1-q))*ol;B.pit=ara(B.pit,1.52,DT*16)});
 p.tek=1;yield*boyunca(1.9,(q,e)=>{B.pit=1.52+Math.sin(e*13)*.1;p.y=ZEMIN+(66+Math.sin(e*13+1)*3)*ol;if(Math.random()<DT*22)toz.push({x:p.x+R(-20,20)*s,y:ZEMIN-3,vx:R(-150,150),vy:-R(70,230),o:1,kar:1})});p.tek=0;
 p.cicek=1;p.hava=true;p.vy=-720*s;p.vx=-k*60*s;for(let i=0;i<16;i++)toz.push({x:p.x+R(-14,14),y:ZEMIN-3,vx:R(-190,190),vy:-R(110,330),o:1.2,kar:1});
 yield*havada(()=>{B.pit=ara(B.pit,p.vy<0?-.5:.1,Math.min(1,DT*6));if(p.y<ZEMIN-8*s)p.gom=0;return p.vy>0&&p.y>=ZEMIN});const v2=p.vy;p.gom=0;p.vy=p.vx=0;kon(v2,yer[0]);yield*bekle(.35);yield*silkin();p.goz='mutlu';p.sev=1.5;kalpler(3);yield*otur(2.6);p.goz=null;p.cicek=0;kazan(10)}

/* ---- panda: yuvarlanma ---- */
function*yuvarS(){yas('genc');yield*yere();const k=p.x>W/2?-1:1,s=OL();yield*don(k);p.mod='comel';p.yat=.22;yield*bekle(.45);p.mod='top';yield*bekle(.16);p.serb=true;p.goz='mutlu';const r=31*s,n=Math.max(1,Math.round(kis((k>0?W-90-p.x:p.x-90),150,W*.55)/(6.2832*r))),x0=p.x,p0=B.pit,son=6.2832*n;
 yield*boyunca(.75+n*.55,q=>{const e=q<.25?q*q*2.2857:q>.6?1-(1-q)*(1-q)*1.4286*.857/.8571*.75/.6:0,z=yum(ara(q,yum(q),.35));B.pit=p0+(son-p0)*z;p.x=kis(x0+k*r*son*z,46,W-46);if(Math.random()<DT*16)toz.push({x:p.x-k*14*s,y:ZEMIN-2,vx:-k*R(20,120),vy:-R(20,80),o:.7})});
 yield*boyunca(.8,(q,e)=>{const z=Math.sin(e*8.5)*.5*(1-q);B.pit=son+z;p.x=kis(p.x+k*r*Math.cos(e*8.5)*8.5*.5*(1-q)*DT,46,W-46)});B.pit-=son;p.serb=false;p.mod='otur';p.goz='sers';p.sers=1;yield*bekle(1.6);p.sers=0;p.goz=null;yield*silkin();p.goz='mutlu';yield*bekle(.7);p.goz=null;kazan(10)}

/* ---- ejderha: kanadıyla uçar ---- */
function*ucS(){yas('genc');yield*yere();const s=S();if(p.x<130||p.x>W-130)yield*git(p.x<W/2?190:W-190,110);yield*don(p.x>W/2?-1:1);
 p.fl=1.57;p.fa=1;p.acH=1;p.bak=[p.x+p.yon*160,ZEMIN-300];yield*bekle(.35);p.mod='comel';p.yat=-.16;p.sqT=.06;yield*boyunca(.42,q=>{p.fl=ara(1.57,1.9,q)});p.sqT=0;p.bak=null;
 p.mod='ucus';p.hava=true;p.yer=null;p.vy=-430*s;p.vx=p.yon*50*s;B.vsq=-2.6;for(let i=0;i<14;i++)toz.push({x:p.x+R(-30,30),y:ZEMIN-2,vx:R(-220,220),vy:-R(10,70),o:.9});p.fl=2;p.ff=4;
 const uc=function*(hx,hy,sure,kal){let k=0;while(k<sure){k+=DT;const dx=hx-p.x,dy=hy-p.y;if(!kal&&Math.hypot(dx,dy)<60*s)return;const hvx=kis(dx*1.7,-250*s,250*s),hvy=kis(dy*2,-210*s,190*s);p.vx+=kis((hvx-p.vx)*2.6,-520*s,520*s)*DT;
   const tir=kis((p.vy-hvy)/(200*s),-1,1.4);p.ff=ara(p.ff,kis(2.5+tir*1.9,1.2,4.6),DT*3);p.fa=ara(p.fa,kis(.8+tir*.4,.34,1.12),DT*3);p.fl+=6.2832*p.ff*DT;p.vy+=((hvy-p.vy)*3.4+Math.cos(p.fl)*760*s*p.fa)*DT;p.x=kis(p.x+p.vx*DT,60,W-60);p.y=Math.min(ZEMIN-14*s,p.y+p.vy*DT);
   if(Math.abs(p.vx)>38*s&&Math.sign(p.vx)!==p.yon&&!p.kilit)p.yon=Math.sign(p.vx);p.ucPit=kis(Math.abs(p.vx)/s*.0011+p.vy/s*.0011-.06,-.5,.42);yield}};
 const ust=Math.max(150*s,ZEMIN-Math.min(ZEMIN*.55,390*s)),k=p.yon;yield*uc(W/2+k*W*.27,ust+40*s,2.8);yield*uc(W/2-k*W*.05,ust-30*s,2.2);
 for(const yan of[-k,k]){yield*uc(W/2+yan*W*.2,ust+60*s,2.4);p.kilit=1;p.yon=-yan;const x0=p.x,y0=p.y;p.yb=-7;p.ye=-3;p.yr=-.25;p.sqT=.1;yield*uc(x0,y0,.6,1);p.sqT=-.05;p.yb=9;p.ye=5;p.yr=.12;p.agz=1;p.ates=1;const h=uc(x0-p.yon*34*s,y0-8*s,1.15,1);while(!h.next().done){const[a,b]=I.agiz;for(let i=0;i<2;i++)if(Math.random()<DT*115)alev.push({x:a,y:b,vx:p.yon*R(260,430)*s+p.vx,vy:R(-20,75)*s,b:R(3,6)*s,o:1});p.vx-=p.yon*120*s*DT;yield}p.ates=0;p.agz=0;p.sqT=0;p.yb=p.ye=p.yr=0;p.kilit=0;for(let i=0;i<3;i++)duman.push({x:I.agiz[0],y:I.agiz[1],vx:p.yon*R(10,40),vy:-R(15,40),b:4*s,bu:9,o:.6,h:.7,r:'214,206,200'})}
 const ix=kis(p.x+p.yon*170*s,120,W-120);yield*uc(ix,ZEMIN-105*s,3);/* konuş: kanatlarla fren */
 for(let q=0;q<2&&p.y<ZEMIN-3;q+=DT){p.vx*=1-DT*4.5;const hvy=kis((ZEMIN-p.y)*2.2,75*s,230*s);p.vy+=((hvy-p.vy)*7+Math.cos(p.fl)*420*s)*DT;p.ff=4.8;p.fa=.85;p.fl+=6.2832*p.ff*DT;p.ucPit=-.42;p.x+=p.vx*DT;p.y+=p.vy*DT;if(Math.random()<DT*24)toz.push({x:p.x+R(-20,20),y:ZEMIN-2,vx:R(-200,200),vy:-R(5,40),o:.6});yield}
 p.vx=0;p.vy=0;p.mod='dur';kon(330*s,yer[0]);yield*boyunca(.5,()=>{p.fl=ara(p.fl%6.2832,1.2,DT*8);p.fa=ara(p.fa,.4,DT*6)});p.acH=null;yield*bekle(.25);yield*silkin();yield*otur(1.5);kazan(10)}

/* ---- resim çizer: iki ayak üstünde, pasteli elinde ---- */
YAS.cizer={...YAS.bebek,ol:.92,bas:1.06,bac:-3};
function*cizS(tip){yas(YAS[kendi()].ol>.8&&SV>0?'cocuk':kendi());yield*yere();const b=46*S();let hx=p.x,iyi=-1;for(let i=0;i<16;i++){const a=R(.16,.84)*W,m=Math.min(260,...resim.map(q=>Math.abs(q.x-a)))-Math.abs(a-p.x)*.06;if(m>iyi)iyi=m,hx=a}
 yield*git(hx-46*S(),70);yield*don(1);tip??=sec(Object.keys(CIZIM).filter(q=>q!==p.sonR));p.sonR=tip;const r={k:CIZIM[tip]().map(k=>[k[0],k[1].map(n=>[kis(n[0],-1.22,1.22)+R(-.018,.018),n[1]+R(-.018,.018)]),k[2]||3]),x:hx,y:ZEMIN-54*S(),b,n:0,son:0};resim=resim.filter(q=>Math.hypot(q.x-r.x,q.y-r.y)>2.1*b);
 p.bak=[hx,ZEMIN-60];yield*bekle(.5);yas('cizer');p.bak=null;resim.push(r);if(resim.length>6)resim.shift();p.r=r;p.mod='dik';p.kalem=1;yield*bekle(.4);
 let uz=0;for(const k of r.k)for(let i=1;i<k[1].length;i++)uz+=Math.hypot(k[1][i][0]-k[1][i-1][0],k[1][i][1]-k[1][i-1][1])*b;const hiz=uz/13,N=nokta(r);let u=ucu(r),ox=p.x;p.uc=[r.x+u[0]*b,r.y+u[1]*b];
 while(r.n<N-.001){let d=hiz*DT;while(d>0&&r.n<N-.001){let n=r.n,k;for(k of r.k){if(n<k[1].length-1)break;n-=k[1].length-1}const i=Math.min(k[1].length-2,Math.floor(n+1e-6)),L=Math.hypot(k[1][i+1][0]-k[1][i][0],k[1][i+1][1]-k[1][i][1])*b+.01,e=Math.min(d/L,1-(n-i),1);r.n+=Math.max(e,1e-4);d-=Math.max(e*L,.01)}
  u=ucu(r)||u;const h=[r.x+u[0]*b,r.y+u[1]*b];p.renk=u[2];p.uc[0]=ara(p.uc[0],h[0],Math.min(1,DT*45));p.uc[1]=ara(p.uc[1],h[1],Math.min(1,DT*45));
  const s=OL(),ist=p.uc[0]-34*s;p.vx=kis((ist-p.x)*3.2,-120*S(),120*S());if(Math.abs(p.vx)<14*S())p.vx=0;p.x=kis(p.x+p.vx*DT,40,W-40);p.adm=(p.adm||0)+Math.abs(p.vx)*DT/s;p.cok=kis((p.uc[1]-(ZEMIN-62*S()))*.35,-8,13);p.bak=null;p.yb=3;p.yr=kis((p.uc[1]-(p.y-74*s))/260,-.35,.35);elUzat();yield}
 r.n=1e4;r.son=t;p.kol=p.kol2=null;p.kalem=0;p.cok=0;p.yb=p.yr=0;p.vx=0;p.mod='dur';yield*bekle(.35);yield*git(p.x-52*S(),70);yield*don(1);p.bak=[r.x,r.y];yield*otur(.7);p.sev=2;p.goz='mutlu';kalpler(4);yield*bekle(1.8);p.goz=null;p.bak=null;kazan(10)}
function elUzat(){const s=OL(),ux=(p.uc[0]-p.x)/s*p.yon,uy=(p.y-p.uc[1])/s,om=I.kalca[3],ox=om[0],oy=-om[1],d=Math.hypot(ux-ox,uy-oy)||1,k=Math.max(10,Math.min(33,d-17));p.kol=[ox+(ux-ox)/d*k,oy+(uy-oy)/d*k];p.kol2=[ox+15,oy+4+Math.sin(t*5)*2]}
function ucu(r){let n=r.n;for(const k of r.k){const m=k[1].length-1;if(n<=m){const i=Math.min(m-1,Math.floor(n)),f=n-i,a=k[1][i],b=k[1][i+1];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,k[0]]}n-=m}return null}
function yeniResim(tip){const b=46*S();const r={k:CIZIM[tip]().map(k=>[k[0],k[1],k[2]||3]),x:p.x,y:ZEMIN-54*S(),b,n:0,son:0};resim.push(r);p.r=r}

/* ---- insan huyları ---- */
function*sallaS(){yas('cocuk');yield*yere();yield*otur(.45);p.goz='mutlu';yield*boyunca(.25,q=>{p.kol=[20+26*q,q*44]});yield*boyunca(2.2,(q,e)=>{p.kol=[45+Math.sin(e*12)*8,45-Math.sin(e*12)*5];p.yr=-.14+Math.sin(e*6)*.05});yield*boyunca(.25,q=>{p.kol=[45-27*q,44*(1-q)]});p.kol=null;p.yr=0;p.goz=null;yield*bekle(.5);kazan(6)}
function*cayS(){yas('yetiskin');yield*yere();yield*otur(.6);const pn=TR==='panda';yield*boyunca(.4,q=>{p.kol=[18-22*yum(q),10+8*q]});p.esya=pn?'bambu':'cay';yield*boyunca(.45,q=>{p.kol=[-4+40*yum(q),18+4*Math.sin(q*3.14)]});p.egim=0;
 for(let i=0;i<3;i++){p.bak=[p.x+p.yon*200,p.y-70];yield*bekle(pn?.2:.7);p.bak=null;yield*boyunca(.4,q=>{p.kol=[36-7*yum(q),18+26*yum(q)]});yield*boyunca(pn?1.5:.75,(q,e)=>{p.egim=pn?0:Math.sin(q*3.14)*.8;p.yr=pn?Math.sin(e*17)*.05:-Math.sin(q*3.14)*.24;p.agz=pn?.35+.35*Math.sin(e*17):.3});p.agz=0;p.yr=0;yield*boyunca(.35,q=>{p.kol=[29+7*yum(q),44-26*yum(q)]});p.egim=0;p.goz='mutlu';if(!pn)duman.push({x:I.agiz[0],y:I.agiz[1],vx:p.yon*22,vy:-12,b:3*S(),bu:9,o:.45,h:.8,r:'255,255,255'});yield*bekle(.7);p.goz=null}
 yield*boyunca(.4,q=>{p.kol=[36-40*yum(q),18]});p.esya=null;p.kol=null;p.sev=1;yield*bekle(.5);kazan(8)}
function*uyuS(){yas('bebek');p.mod='esne';p.agz=.9;yield*bekle(1);p.agz=0;p.mod='dur';yield*bekle(.3);if(p.yer?.z){yield*don(-p.yon);yield*bekle(.15);yield*don(-p.yon)}p.mod='otur';yield*bekle(.5);p.mod='uyu';p.goz='kapa';p.kulH=.3;yield*bekle(R(6,9));p.kulH=0;p.goz=null;yield*bekle(.4);yield*esneS()}
function*pipoS(){yield*yere();yield*git(kis(p.x,130,W-130),70);yield*don(1);p.yas='yasli';puf(p.x,p.y-80*S(),26,1.9);p.mod='koltuk';p.kt=0;p.puf=0;p.pu=1;p.yon=1;while(p.kt<15.6){p.kt+=DT;const e=p.kt%4.6,s=KS(),ag=p.kt>1,ex=43+p.pu*8,ey=-111+p.pu*36;p.pu=ara(p.pu,e>.35&&e<1.95?0:1,Math.min(1,DT*7));
  if(ag&&Math.random()<DT*2.4)duman.push({x:p.x+ex*s,y:p.y+ey*s,vx:R(-3,6),vy:-R(18,28),b:R(3,5)*s,bu:5,o:.5,h:.42,r:'235,238,236'});
  if(ag&&e>2.35&&e<3.25&&Math.random()<DT*32)duman.push({x:p.x-14*s,y:p.y-99*s,vx:R(-125,-70),vy:R(-30,-6),b:R(3,5)*s,bu:15,o:.55,h:.42,r:'240,242,240'});
  if(ag&&e>3.3&&p.puf!==Math.floor(p.kt/4.6)+1){p.puf=Math.floor(p.kt/4.6)+1;duman.push({halka:1,x:p.x-34*s,y:p.y-112*s,vx:-34,vy:-30,b:6*s,bu:13,o:.95,h:.4,r:'245,247,245'})}yield}
 p.mod='dur';p.yas='';yas(kendi());puf(p.x,p.y-80*S(),22,1.9);yield*bekle(.5)}

/* ---- sevgi: okşanınca eline yaslanır, bazen yanına gelir ---- */
function*oksaS(){if(p.mod!=='uyu')p.mod='otur';p.goz='mutlu';p.kulH=.35;p.okk=1.3;let n=0;while(p.okk>0){p.okk-=DT;n+=DT;const s=OL(),d=kis((fare.x-p.x)*p.yon/s,-40,60),u=kis((p.y-fare.y)/s-70,-30,30);p.yb=ara(p.yb||0,d*.17,DT*4);p.ye=ara(p.ye||0,-u*.12+Math.sin(n*5)*1.3,DT*4);p.yr=ara(p.yr||0,d*.006+Math.sin(n*2.6)*.09,DT*4);p.sev=.4;if(Math.random()<DT*1.5)kalpler(1);yield}kazan(3);p.yb=p.ye=p.yr=0;p.kulH=0;yield*bekle(.6);p.goz=null;p.bak=[p.x+p.yon*160,p.y-60];p.yr=.16;yield*bekle(1.4);p.yr=0;p.bak=null}
function*yaninaS(){yas(kendi());yield*yere();if(fare.x>0){const k=p.x>fare.x?1:-1;yield*git(fare.x+k*64*S(),62);yield*don(-k)}yield*otur(.7);p.yr=.2;yield*bekle(1);p.goz='kapa';yield*bekle(.55);p.goz=null;yield*bekle(.6);p.yr=-.12;yield*bekle(1.1);p.yr=0;yield*bekle(.6)}
/* ---- yönetim ---- */
function sifirla(){Object.assign(p,{sen:null,serb:false,gom:0,kol:null,kol2:null,kafaIn:0,bak:null,yu:null,cicek:0,ates:0,silk:0,yat:0,sqT:0,kip:0,agz:0,ye:0,yb:0,yr:0,kulH:0,acH:null,sers:0,goz:null,tek:0,esya:null,egim:0,kalem:0,cok:0,kilit:0,mod:'dur'});if(p.r&&!p.r.son){p.r.son=t}if(!p.hava)p.vx=p.vy=0;B.pit=((B.pit+3.1416)%6.2832+6.2832)%6.2832-3.1416}
function*dusS(){p.hava=true;p.yer=null;p.mod='dur';let y=null;yield*havada(()=>{const y0=p.y-p.vy*DT;y=p.vy>0?yer.filter(q=>q.y>=y0-3&&q.y<=p.y&&p.x>q.x-6&&p.x<q.x+q.w+6).sort((a,b)=>a.y-b.y)[0]||(p.y>=ZEMIN?yer[0]:null):null;return y});y??=yer[0];const v=p.vy,u=p.vx;p.vy=0;kon(v,y);for(let k=0;k<.35&&y.z;k+=DT){p.vx*=1-DT*8;p.x=kis(p.x+p.vx*DT,46,W-46);yield}p.vx=0;yield*bekle(.25);if(v>900*S())yield*silkin()}
function basla(g){const h=p.hava||p.gom||p.y<ZEMIN&&!p.yer;if(p.mod==='koltuk'){puf(p.x,p.y-80*S(),22,1.9);p.yas=''}if(p.gom){p.y=ZEMIN;p.vy=-300}sifirla();p.sen=(function*(){if(h)yield*dusS();yield*g()})()}
const SEN={ciz:()=>cizS(),salla:sallaS,cay:cayS,uyu:uyuS,tirman:tirmanS,pipo:pipoS,ozel:()=>HUY[TR][1](),gez:gezS};
const HUY={keci:['Tosla',toslaS],kedi:['Yumak oyna',yumakS],tilki:['Toprağa dal',dalS],panda:['Yuvarlan',yuvarS],ejder:['Uç, alev at',ucS]};
function karar(){sifirla();yas(kendi());if(p.yer&&!p.yer.z){const k=Math.random();return k<.4?tirmanS():k<.8?(function*(){yield*yere()})():k<.9&&gece()?uyuS():(function*(){yield*otur(2)})()}if(p.son1!=='gez'&&Math.random()<.75){p.son1='gez';return Math.random()<.4?yaninaS():gezS()}
 const l=['ciz','tirman','tirman','ozel','ozel','pipo','cay','salla','uyu'].filter(k=>acik(k)&&k!==p.son1),k=sec(l)||'gez';p.son1=k;return SEN[k]()}
function adim(dt){const n=Math.max(1,Math.ceil(dt/.0105));for(let i=0;i<n;i++)adim1(dt/n)}
function adim1(dt){for(const i of[...ikon,pencere]){i.s*=Math.exp(-dt*7);i.vx+=(-150*i.ox-9*i.vx)*dt;i.ox+=i.vx*dt;i.vr+=(-170*i.ro-7*i.vr)*dt;i.ro+=i.vr*dt}if(DON>0){DON-=dt;return}
 DT=dt;t+=dt;p.sev=Math.max(0,p.sev-dt);const hd=YAS[p.yas]||YAS.cocuk;for(const k in A)A[k]+=(hd[k]-A[k])*Math.min(1,dt*4);
 for(const q of duman){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=1-dt*1.6;q.vy*=1-dt*(q.halka?.2:1.1);q.b+=dt*(q.bu||9);q.o-=dt*q.h*.75}duman=duman.filter(q=>q.o>0);
 for(const q of toz){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=520*dt;q.o-=dt*1.5}toz=toz.filter(q=>q.o>0);for(const q of alev){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=1-dt*2.6;q.vy-=90*dt;q.b+=dt*24;q.o-=dt*1.75}alev=alev.filter(q=>q.o>0);yazi.forEach(q=>q.t+=dt);yazi=yazi.filter(q=>q.t<.95);
 topAdim();if(p.mod==='tut'){p.sal=ara(p.sal||0,kis((p.fvx||0)*p.yon/700,-1,1),dt*9);p.fvx=(p.fvx||0)*(1-dt*7);p.fvy=(p.fvy||0)*(1-dt*7)}
 else if(!window.BOS){p.sen??=karar();if(p.sen.next().done)p.sen=null}
 pozla();kalp.forEach(k=>{k.g+=dt;if(k.g>0){k.y-=42*dt;k.x+=k.vx*dt;k.o-=dt*.75}});kalp=kalp.filter(k=>k.o>0);resim=resim.filter(r=>!r.son||t-r.son<60)}
