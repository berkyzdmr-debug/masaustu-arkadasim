/* ================= FAREYLE OYUN ================= */
let fareT=0,sars=[];
/* fare bu ekranda ve yakın zamanda oynadıysa yeri */
const fareHedef=(sn=45)=>fare.x>20&&fare.x<W-20&&fare.y>10&&fare.y<ZEMIN&&performance.now()-fareT<sn*1000?{x:fare.x,y:fare.y}:null;
/* oyuncağı (x,y) noktasından geçecek hızla at */
function nisan(h,T,g){const s=S();T=T||kis(Math.hypot(h.x-oy.x,h.y-oy.y)/(620*s),.5,1.15);oy.vx=kis((h.x-oy.x)/T,-1000*s,1000*s);oy.vy=kis((h.y-oy.y)/T-.5*g*s*T,-1150*s,200*s)}
/* petin oyuncağa değdiği an */
function temas(){const s=S(),h=fareHedef();DON=.03;if(oy.tur==='tilki'||oy.tur==='ejder'){oy.agiz=1;p.sev=1.2;kalpler(3)}else if(oy.tur==='kedi'){oy.ku=0;oy.vx*=.1;oy.vy=0;p.sev=1;kalpler(2)}
 else if(oy.tur==='keci'){h?nisan(h,0,1500):(oy.vx=p.yon*R(300,520)*s,oy.vy=-R(450,700)*s);yazi.push({x:oy.x,y:oy.y-40,t:0,y0:'TOK!'});for(let i=0;i<5;i++)toz.push({x:oy.x,y:oy.y,vx:R(-140,140),vy:R(-160,40),o:.9,yil:1})}
 else{const u=h?kis((h.x-oy.x)*.8,-230*s,230*s):R(-90,90)*s;oy.vx=u;oy.vy=-R(230,320)*s;p.sev=.6}}
/* sen fırlatınca: koş, altına gir, sıçra, yakala; tilki ve ejderha sana geri getirir */
function*yakalaS(){if(!oy||oy.tur!==TR)return;yas(kendi());p.istek=1;p.son1='oyuncak';const s=S();p.kulH=-.3;if(!(p.yer&&p.yer.z))yield*yere();p.kulH=0;
 for(let d=0;d<3&&oy&&!oy.el&&!oy.agiz;d++){p.mod='dur';let q=0;for(;q<(TR==='panda'?10:4)&&oy&&!oy.el;q+=DT){const u=kis(oy.x+oy.vx*.22,50,W-50)-p.x,y=p.y-oy.y;p.bak=[oy.x,oy.y];if(Math.abs(u)>12*s)p.yon=u>0?1:-1;p.vx+=kis(kis(u*5,-470*s,470*s)-p.vx,-1500*s*DT,1500*s*DT);p.x=kis(p.x+p.vx*DT,46,W-46);if(q>.12&&Math.abs(oy.x-p.x)<100*s&&(y<=62*s||y<240*s&&oy.vy>-120*s))break;yield}
  p.vx=0;if(!oy||oy.el)return;const y=p.y-oy.y;let v=0;const yakin=()=>oy&&!oy.el&&(Math.hypot(oy.x-I.agiz[0],oy.y-I.agiz[1])<54*s||Math.hypot(oy.x-p.x,oy.y-(p.y-45*s))<44*s);
  if(TR==='keci')p.kafaIn=1;if(TR==='tilki'||TR==='ejder')p.agz=.7;const z=zipla(kis(oy.x+oy.vx*.24,55,W-55),ZEMIN,yer[0],{bek:.05,tep:kis(y-52*s,22*s,210*s)});while(!z.next().done){if(!v&&yakin()){v=1;temas();p.agz=0}yield}
  p.kafaIn=0;p.agz=0;if(!v&&yakin()){v=1;temas()}if(v)break}
 p.bak=null;if(oy&&oy.agiz){yield*otur(.5);const h=fareHedef(600);if(h){p.goz='mutlu';yield*git(kis(h.x+(p.x<h.x?-1:1)*55*s,60,W-60),170);yield*don(h.x>=p.x?1:-1)}p.goz=null;p.bak=h?[h.x,h.y]:null;yield*otur(.7);if(oy){oy.agiz=0;oy.vx=p.yon*70*s;oy.vy=-60*s}yield*bekle(.9);p.bak=null}
 else if(oy&&TR==='kedi'){p.goz='mutlu';p.kol=[26,3];yield*bekle(1);p.kol=null;p.goz=null}kazan(3)}
function firlatildi(){if(!oy)return;p.kovala=performance.now();if(!p.hava&&p.mod!=='tut'&&!p.gec&&p.mod!=='koltuk')basla(yakalaS)}
/* oyuncaksız: fareyi görür, altına koşar, kendine göre yakalamaya çalışır */
function*fareOyunS(){yas(kendi());if(!fareHedef(600)){p.yr=.25;yield*bekle(1);p.yr=0;return}yield*yere();const s=S();for(let n=0;n<3;n++){p.mod='dur';for(let q=0;q<3;q+=DT){const h=fareHedef(600);if(!h)return;const u=kis(h.x,55,W-55)-p.x;p.bak=[h.x,h.y];if(Math.abs(u)>14*s)p.yon=u>0?1:-1;p.vx+=kis(kis(u*4,-330*s,330*s)-p.vx,-1100*s*DT,1100*s*DT);p.x=kis(p.x+p.vx*DT,46,W-46);if(Math.abs(u)<46*s)break;yield}p.vx=0;const h=fareHedef(600);if(!h)return;const y=p.y-h.y;p.bak=[h.x,h.y];
  if(TR==='ejder'&&y>60*s){p.ye=-6;p.yr=-.3;yield*bekle(.45);p.agz=1;p.ates=1;for(let q=0;q<.55;q+=DT){const g=fareHedef(600)||h,[a,b]=I.agiz,m=Math.hypot(g.x-a,g.y-b)||1;for(let i=0;i<2;i++)if(Math.random()<DT*110)alev.push({x:a,y:b,vx:(g.x-a)/m*R(300,430)*s,vy:(g.y-b)/m*R(300,430)*s+60*s,b:R(3,5)*s,o:1});yield}p.ates=0;p.agz=0;p.ye=p.yr=0;yield*bekle(.6)}
  else if(TR==='panda'&&y>70*s){p.mod='dik';p.goz='mutlu';for(let q=0;q<1.5;q+=DT){const g=fareHedef(600)||h;p.kol=[14+kis((g.x-p.x)*p.yon/s*.2,-8,18),60+Math.sin(q*13)*13];p.kol2=[8,56-Math.sin(q*13)*13];yield}p.kol=p.kol2=null;p.goz=null;p.mod='dur';yield*bekle(.3)}
  else{p.mod='comel';p.kip=TR==='kedi'?1:0;yield*bekle(R(.35,.7));p.kip=0;const g=fareHedef(600)||h;if(TR==='keci')p.kafaIn=1;let v=0;const z=zipla(kis(g.x,55,W-55),ZEMIN,yer[0],{bek:.08,tep:kis(p.y-g.y-60*s,26*s,190*s)});while(!z.next().done){const f=fareHedef(600);if(!v&&f&&Math.hypot(f.x-I.agiz[0],f.y-I.agiz[1])<48*s){v=1;p.sev=1;TR==='keci'?yazi.push({x:f.x,y:f.y-24,t:0,y0:'TOS!'}):kalpler(3)}yield}p.kafaIn=0;yield*bekle(R(.2,.6))}}
 p.bak=null;p.goz='mutlu';yield*otur(1.1);p.goz=null;kazan(3)}
/* fareyi petin yakınında hızlıca sallarsan oyuna çağırırsın */
function fareIzle(X,Y){const T=performance.now(),d=X-(fareIzle.x??X);if(fareIzle.x===undefined||Math.abs(d)>3||Math.abs(Y-(fareIzle.y??Y))>3)fareT=T;fareIzle.x=X;fareIzle.y=Y;if(Math.abs(d)>7){const y=Math.sign(d);if(y!==fareIzle.s){fareIzle.s=y;sars.push(T)}}sars=sars.filter(q=>T-q<1100);
 if(sars.length>=6&&!bas&&!(oy&&oy.el)&&!(yt&&yt.el)&&Math.hypot(X-p.x,Y-(p.y-50*S()))<330*S()&&!ustunde({clientX:X,clientY:Y})&&!p.hava&&!p.gec&&!p.merakta&&!p.kalem&&!p.fareOy&&(!mesgul()||p.mod==='uyu'&&!mama&&!firca&&!kus())&&['dur','otur','uyu'].includes(p.mod)){sars=[];p.fareOy=1;p.istek=1;basla(function*(){p.fareOy=1;p.istek=1;yield*fareOyunS()})}
 /* balona hızlı değersen iter */
 if(oy&&oy.tur==='panda'&&!oy.el&&fareIzle.t){const g=Math.max(8,T-fareIzle.t)/1000,vx=d/g,vy=(Y-(fareIzle.py??Y))/g;if(Math.hypot(vx,vy)>420&&Math.hypot(X-oy.x,Y-oy.y)<oy.f.r*S()*1.35){oy.vx=kis(vx*.45,-420,420);oy.vy=kis(vy*.45,-380,250)}}fareIzle.t=T;fareIzle.py=Y}
/* fare yanında durunca: dokunur, uzanır, tırmanmaya çalışır, bazen asılır kalır */
const yanAcik=()=>{const h=fareHedef(600);if(!h)return null;const s=S();return Math.abs(h.x-p.x)<175*s&&p.y-h.y>-6*s&&p.y-h.y<265*s?h:null};
/* fareye asılıp sallanır, sonra düşer */
function*asilS(){const s=S();p.asili=1;p.hava=true;p.yer=null;p.vx=p.vy=0;p.goz='mutlu';kalpler(3);let sx=0;for(let q=0;q<2.4;q+=DT){const f=fareHedef(600);if(!f)break;const x0=p.x,ty=kis(f.y+72*OL(),95*s,ZEMIN+30);p.x=ara(p.x,kis(f.x,40,W-40),Math.min(1,DT*14));p.y=ara(p.y,Math.min(ty,ZEMIN-2),Math.min(1,DT*14));sx=ara(sx,(p.x-x0)/DT,DT*6);p.sal=kis(sx*p.yon/600+Math.sin(q*9)*.35,-1,1);p.kol=[13+Math.sin(q*13)*3,74];p.kol2=[7-Math.sin(q*13)*3,74];yield}p.asili=0;p.goz=null;p.kol=p.kol2=null;p.vx=kis(sx,-500,500)*.6;p.sal=0;yield*dusS();if(!p.yer)p.yer=yer[0];}
function*dokunS(){yas(kendi());p.fareOy=1;p.istek=1;const s=S();let h=yanAcik();if(!h)return;p.kulH=-.2;p.bak=[h.x,h.y];yield*don(h.x>=p.x?1:-1);p.bak=[h.x,h.y];yield*bekle(.25);p.kulH=0;
 for(let n=0;n<4;n++){h=yanAcik();if(!h)break;const o=OL(),y=p.y-h.y,u=Math.abs(h.x-p.x);p.bak=[h.x,h.y];
  if(y<72*o){if(u>52*o){const g=git(h.x-(h.x>p.x?1:-1)*42*o,60);for(let q=0;q<1.6&&!g.next().done;q+=DT)yield;p.vx=0}h=yanAcik();if(!h)break;yield*don(h.x>=p.x?1:-1);p.mod='dur';for(let i=0;i<3;i++){yield*boyunca(.26,z=>{const f=yanAcik()||h,k=Math.sin(z*3.14);p.bak=[f.x,f.y];p.kol=[18+kis((f.x-p.x)*p.yon/o-18,-6,26)*k,kis((p.y-f.y)/o,2,46)*k]});if(i===1){p.sev=.6;kalpler(1)}}p.kol=null;yield*bekle(R(.3,.7))}
  else if(y<140*o||n===0){/* iki ayak üstünde, tırmanır gibi */if(u>34*o){const g=git(kis(h.x-(h.x>p.x?1:-1)*24*o,50,W-50),70);for(let q=0;q<1.8&&!g.next().done;q+=DT)yield;p.vx=0}h=yanAcik();if(!h)break;yield*don(h.x>=p.x?1:-1);p.mod='dik';yield*bekle(.2);for(let q=0;q<1.5;q+=DT){const f=yanAcik()||h,g=kis((f.x-p.x)*p.yon/o,-4,26),v=kis((p.y-f.y)/o-14,44,78);p.bak=[f.x,f.y];p.kol=[12+g*.6,v-6+Math.sin(q*12)*13];p.kol2=[8+g*.6,v-6-Math.sin(q*12)*13];p.cok=-6*Math.abs(Math.sin(q*6));yield}p.kol=p.kol2=null;p.cok=0;p.mod='dur';yield*bekle(.25)}
  else{/* sıçrar; yetişirse asılır */p.mod='comel';p.kip=1;yield*bekle(.5);p.kip=0;h=yanAcik();if(!h)break;let as=0;const z=zipla(kis(h.x,50,W-50),ZEMIN>p.y+4&&p.yer?p.y:ZEMIN,p.yer||yer[0],{bek:.08,tep:kis(p.y-h.y-46*o,26*s,215*s)});while(!z.next().done){const f=fareHedef(600);if(f&&Math.hypot(f.x-I.bas[0]*0-p.x,f.y-(p.y-72*o))<40*s){as=1;break}yield}
   if(as){yield*asilS();yield*bekle(.4);break}else yield*bekle(.3)}}
 p.bak=null;p.goz='mutlu';p.sev=.7;yield*otur(1);p.goz=null;kazan(2);dokunT=performance.now();ulasF=fareT;ulasT=dokunT}
let dokunT=0;
setInterval(()=>{if(!window.hazir||window.DUR||ORTU||oy||bas||yt&&yt.el||p.hava||p.gec||p.merakta||p.fareOy||p.kalem||p.kovala||mesgul()||!['dur','otur'].includes(p.mod)||p.yer&&p.yer.yv)return;const T=performance.now();if(T-dokunT<5000||T-fareT<650||T-fareT>20000||!window.yakAc||!yanAcik()||ustunde({clientX:fare.x,clientY:fare.y}))return;dokunT=T;basla(dokunS)},250);
/* fare başka ekrandaysa ne yanda: 1 sağ, -1 sol, 0 bu ekranda (ya da geçilemiyor) */
const fareYon=()=>{if(fare.x===-999)return 0;if(fare.x>W+4)return KOMSU.sag?1:0;if(fare.x<-4)return KOMSU.sol?-1:0;return fare.y<-10||fare.y>ZEMIN+90?(KOMSU.sag?1:KOMSU.sol?-1:0):0};
/* fare öbür ekrana geçince fark eder, kenara koşar, hâlâ oradaysa peşinden geçer */
let disT=0,takipT=-1e9;
function*takipS(){let y=fareYon();if(!y)return;yas(kendi());p.fareOy=1;const s=S(),bak=()=>p.bak=[p.x+y*500,kis(fare.y,0,ZEMIN)];p.kulH=-.35;yazi.push({x:p.x,y:p.y-105*s,t:0,y0:'!'});bak();yield*don(y);bak();yield*bekle(.35);p.kulH=0;yield*yere();
 const g=git(y>0?W-64:64,250);while(!g.next().done){if(fareYon()!==y)break;yield}p.vx=0;if(fareYon()===y){bak();p.ye=-5;yield*bekle(.35);p.ye=0}if(fareYon()!==y){p.bak=null;yield*otur(.8);takipT=performance.now()-6000;return}
 p.bak=null;yield*gecS(y,1);p.fareOy=1;takipT=performance.now();const h=fareHedef(900);if(h){p.bak=[h.x,h.y];p.goz='mutlu';yield*bekle(.35);p.goz=null;if(!yanAcik())yield*git(kis(h.x+(p.x<h.x?-1:1)*60*s,50,W-50),190);if(yanAcik())yield*dokunS();else{const q=fareHedef(900);if(q){yield*don(q.x>=p.x?1:-1);p.bak=[q.x,q.y]}yield*otur(1.4);p.bak=null}}takipT=performance.now()}
setInterval(()=>{const T=performance.now();if(!window.hazir||window.DUR||!fareYon()){disT=0;return}disT=disT||T;const ara=HAREKET==='sakin'?45000:HAREKET==='yaramaz'?4000:12000;if(T-disT<900||T-fareT>9e5||T-takipT<ara||oy||bas||yt&&yt.el||p.hava||p.gec||p.merakta||p.fareOy||p.kalem||p.kovala||mesgul()||!['dur','otur'].includes(p.mod)||p.yer&&p.yer.yv)return;takipT=T;basla(takipS)},300);
/* fareni bir yerde bırakınca ona ulaşmaya çalışır: yaklaşır, tırmanır, gitgide yükseğe sıçrar */
let ulasF=0,ulasT=-1e9;
function*ulasS(){yas(kendi());p.fareOy=1;p.istek=1;const s=S();{const y=fareYon();if(y){yield*gecS(y,1);p.fareOy=1;yield*bekle(.5)}}
 const nerede=()=>fareHedef(1200);let h=nerede();if(!h)return;p.kulH=-.3;p.bak=[h.x,h.y];yield*don(h.x>=p.x?1:-1);p.bak=[h.x,h.y];yazi.push({x:p.x,y:p.y-105*s,t:0,y0:'?'});yield*bekle(.7);p.kulH=0;
 if(!yanAcik()){const ce=(y,X)=>Math.abs(X-h.x)+Math.max(0,y-h.y-150*s)*1.3,yc=ce(ZEMIN,kis(h.x,50,W-50)),l=yer.filter(y=>!y.z&&y.y>80*s&&y.y>=h.y-4).map(y=>{const X=kis(h.x,y.x+Math.min(30,y.w/2),y.x+y.w-Math.min(30,y.w/2));return{y,X,c:ce(y.y,X)}}).filter(q=>q.c<yc-50*s&&(q.y===p.yer||yolBul(q.y)?.length)).sort((a,b)=>a.c-b.c),b=l[0];
  if(b){if(b.y!==p.yer)yield*cikS(b.y);if(p.yer===b.y&&b.y.w>110)yield*git(b.X,90)}else{yield*yere();yield*git(kis(h.x+(p.x<h.x?-34:34)*s,50,W-50),130)}
  h=nerede();if(!h)return;if(!yanAcik()&&!(p.yer&&p.yer.z)&&Math.abs(h.x-p.x)>150*s){p.ye=-6;p.yr=-.2;p.bak=[h.x,h.y];yield*bekle(.9);p.ye=p.yr=0;yield*yere();yield*git(kis(h.x,50,W-50),130)}}
 if(yanAcik()){yield*dokunS();return}
 for(const k of[.35,.66,1]){h=nerede();if(!h||!p.yer)break;const y=p.yer,X=y.z?kis(h.x,50,W-50):kis(h.x,y.x+10,y.x+y.w-10);yield*don(X>=p.x?1:-1);p.mod='comel';p.kip=1;p.bak=[h.x,h.y];yield*bekle(.35+k*.55);p.kip=0;if(!yer.includes(y))break;let as=0;const z=zipla(X,y.y,y,{bek:.1,tep:kis((p.y-h.y-50*OL())*k,50*s,Math.max(60*s,p.y-96*s))});while(!z.next().done){const f=nerede();if(f&&Math.hypot(f.x-p.x,f.y-(p.y-72*OL()))<46*s){as=1;break}yield}if(as){yield*asilS();break}p.mod='otur';h=nerede();if(h)p.bak=[h.x,h.y];p.yr=-.15;yield*bekle(.55);p.yr=0}
 p.bak=null;p.goz='mutlu';p.sev=.8;yield*otur(1.3);p.goz=null;kazan(3);ulasF=fareT;ulasT=performance.now()}
setInterval(()=>{if(!window.hazir||window.DUR||ORTU||oy||bas||yt&&yt.el||p.hava||p.gec||p.merakta||p.fareOy||p.kalem||p.kovala||mesgul()||!['dur','otur'].includes(p.mod)||p.yer&&p.yer.yv||!window.yakAc||!fareT||fareYon())return;const T=performance.now(),b=HAREKET==='sakin'?20000:HAREKET==='yaramaz'?4000:7000;if(T-fareT<b||T-fareT>1.2e6||ulasF===fareT&&T-ulasT<240000)return;ulasF=fareT;ulasT=T;basla(ulasS)},600);
