/* ================= MERAK VE ŞEKERLEME ================= */
const simdi=()=>window.SAAT?new Date(window.SAAT):new Date(),gece=()=>simdi().getHours()<6;
/* saat başı kısa şekerleme: her saat bir kez, ilk birkaç dakikada */
function sekerleme(){const d=simdi(),k=d.getDate()*24+d.getHours();if(d.getMinutes()>4||p.sekerSaat===k)return false;p.sekerSaat=k;return true}
/* simgenin kopyası üstünde sallanır; gerçek simge yerinden oynamaz */
const SAL=document.getElementById('sal');let salR={},salK=0;
function salla(k,g){const q=k&&ikonHep.find(a=>a.k===k),u=q&&salR[k];if(!u||g<=0){if(salK){SAL.style.display='none';salK=0}return}if(salK!==k){salK=k;SAL.src=u;SAL.style.display='block'}const n=(q.w<=100?q.w:48)*1.14;SAL.style.width=SAL.style.height=n+'px';SAL.style.transform=`translate(${(q.x-n/2+Math.sin(t*23)*2.4*g).toFixed(1)}px,${(q.y-n*.06-Math.abs(Math.sin(t*19))*3*g).toFixed(1)}px) rotate(${(Math.sin(t*27)*8*g).toFixed(1)}deg)`}
let olay=null,olayT=0,ikonHep=[];
/* çöpe ya da masaüstündeki klasöre dosya girdi: {tur:'cop'|'klasor',k:simge kimliği,yon:başka ekrandaysa yönü} */
function olayGeldi(o){if(!window.hazir||window.DUR)return;olay=o;olayT=performance.now();if(p.hava||p.mod==='tut'||p.gec||bas||p.kalem||p.mod==='koltuk'||p.merakta||mesgul()&&p.mod!=='uyu')return;p.dinlendi=1;basla(merakS)}
const olayVar=()=>olay&&performance.now()-olayT<25000;
function kagit(x,y,n,yon){for(let i=0;i<n;i++)toz.push({x:x+R(-10,10)*S(),y,vx:yon*R(30,190)*S()+R(-60,60),vy:-R(150,360)*S(),o:1.5,kagit:R(0,6),renk:sec(['#ffffff','#fff3d6','#dcecff','#ffe0e6'])})}
function*merakS(){const o=olay;olay=null;if(!o)return;yas(kendi());p.merakta=1;const s=S();p.kulH=-.35;p.sev=0;yazi.push({x:p.x,y:p.y-105*s,t:0,y0:'!'});yield*bekle(.35);p.kulH=0;
 const bul=()=>ikonHep.find(q=>q.k===o.k),yb=()=>yer.find(y=>y.i&&y.k===o.k);if(!bul()&&o.yon){yield*gecS(o.yon,1);p.merakta=1;for(let k=0;k<1.6&&!bul();k+=DT)yield}
 const q=bul();if(!q){p.yr=.25;p.bak=[p.x+p.yon*200,p.y-200];yield*bekle(1);p.yr=0;p.bak=null;p.merakta=0;return}
 if(p.yer&&p.yer.yv)yield*yataktanCik();let y=yb();const cx=q.x;p.bak=[cx,q.y];if(y&&y!==p.yer&&yolBul(y)?.length)yield*cikS(y);y=yb();
 if(!y||p.yer!==y){yield*yere();yield*git(kis(cx+(p.x<cx?-1:1)*40*s,50,W-50),260);yield*don(cx>=p.x?1:-1);p.bak=[cx,q.y];p.mod='dik';yield*bekle(1.5);p.mod='dur';p.bak=null;p.merakta=0;return}
 p.mod='comel';p.yat=.22;p.ye=24;p.yb=10;p.bak=[p.x+p.yon*20,p.y+80*s];yield*bekle(.55);const uz=p.x+p.yon*26*s,yy=p.y-4*s;
 if(o.tur==='klasor'){for(let i=0;i<9;i++){yield*boyunca(.19,z=>{salla(o.k,1);p.kol=[26+Math.sin(z*6.28)*11,-3+Math.max(0,Math.cos(z*6.28))*9];p.yr=Math.sin(z*6.28)*.07});if(i%2)kagit(uz,yy,2,-p.yon)}p.kol=null;p.yr=0;p.ye=-4;yield*boyunca(.3,z=>salla(o.k,1-z));salla(0,0);kagit(uz,yy,5,p.yon);p.goz='mutlu';p.sev=1;yield*bekle(1.1);p.goz=null}
 else{for(let i=0;i<3;i++){yield*boyunca(.28,z=>{salla(o.k,.55);p.ye=24+Math.sin(z*3.14)*6;p.yr=.06*(i%2?1:-1)});yield*bekle(.18)}p.ye=0;p.yb=-6;p.yr=-.3;p.agz=.7;p.kulH=.3;yield*bekle(.6);p.yr=.3;p.ye=14;p.yb=8;p.agz=1;yazi.push({x:p.x,y:p.y-100*s,t:0,y0:'HAPŞU!'});kagit(uz,yy,3,p.yon);puf(uz,yy,6,.5);B.vsq=2.4;yield*boyunca(.45,z=>salla(o.k,1.2*(1-z)));salla(0,0);yield*bekle(.22);p.agz=0;p.ye=p.yb=p.yr=0;p.kulH=0;yield*silkin();yield*bekle(.4)}
 p.ye=p.yb=p.yat=0;p.bak=null;p.mod='dur';p.merakta=0;kazan(2);yield*otur(R(1,2.2))}
