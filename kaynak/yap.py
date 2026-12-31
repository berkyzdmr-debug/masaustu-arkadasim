import re
K='3b/'
t=open(K+'balcony_onizleme.html').read()
def r(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:90]); t=t.replace(a,b)
def kes(a,b,y):
    global t
    i=t.index(a);j=t.index(b,i);t=t[:i]+y+t[j:]
i=t.index('<style>');j=t.index('</head>')
t=t[:i]+"<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none';script-src 'unsafe-inline';style-src 'unsafe-inline';img-src data:\"><style>html,body{margin:0;height:100%;overflow:hidden;background:transparent}canvas,#go,#fik,#mak{position:absolute;left:0;top:0;pointer-events:none;will-change:transform}#c{display:block;touch-action:none;user-select:none;pointer-events:auto;will-change:auto}#yb,#yo{opacity:0;transition:opacity .25s}#go{width:100px;height:24px;margin:-12px 0 0 -50px;background:radial-gradient(closest-side,rgba(8,20,26,.5),rgba(8,20,26,.28) 55%,transparent)}</style>"+t[j:]
i=t.index('<div id="ust">');j=t.index('<script>',i);t=t[:i]+t[j:]
i=t.index('<canvas id="c"');t=t[:i]+'<div id="res"></div><div id="go"></div><img id="sal" alt="" style="display:none;position:absolute;left:0;top:0;transform-origin:50% 90%;pointer-events:none"><canvas id="yb" class="yk"></canvas><canvas id="u"></canvas><canvas id="yo" class="yk"></canvas><canvas id="oyk" style="display:none"></canvas>'+t[i:]
r('<script>"use strict"','<script>window.DOGRUDAN=1;"use strict"') if '<script>"use strict"' in t else r('<script>var U3=','<script>window.DOGRUDAN=1;var U3=') if '<script>var U3=' in t else (_ for _ in ()).throw(SystemExit(t[t.index('<script>'):][:80]))
# ekran: zemin görev çubuğunun üstü, basamaklar gerçek masaüstünden
kes("function boyut(){","\nlet p,t=0","""let BUYUT=1,CIZSIN=true,PENCEREDE=true,HAREKET='normal',KARE=60,yerKur=0;
const OYK=document.getElementById('oyk'),GOL=document.getElementById('go'),RES=document.getElementById('res');
function boyut(){const d=1;W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;c.style.width=W+'px';c.style.height=H+'px';x.setTransform(d,0,0,d,0,0);ZEMIN=H;pencere={x:-9999,y:0,w:1,h:1,ox:0,vx:0,ro:0,vr:0,s:0};if(!yer.length)yer=[{x:0,w:W,y:ZEMIN,z:1}];yer[0].w=W;yer[0].y=ZEMIN;
 if(window.p&&window.hazir&&!p.gec){sifirla();p.hava=true;p.yer=null;p.x=kis(p.x,60,W-60);p.y=Math.min(p.y,ZEMIN-2);p.vx=0;p.vy=0;p.sen=dusS()}}""")
r("const S=()=>Math.min(1.15,Math.max(.85,W/1200));","const S=()=>Math.min(1.15,Math.max(.9,W/1500))*BUYUT;")
r("ESIK=[40,70,110,160]","ESIK=[300,1500,4500,10000]")
r("GEREK={ciz:0,uyu:0,salla:1,tirman:1,","GEREK={ciz:0,uyu:0,parkur:0,gel:0,gec:0,salla:1,tirman:0,")
# büyüme kaydı pet başına
kes("function kazan(n){","\nfunction buyu(){","let ILER={},sevgi=12;/* büyüme: dakikada 4 puan; senin ilgin en çok o kadar daha ekler */\nfunction kazan(n,sure){if(SV>=4)return ciz_ust();if(!sure){if(!p.istek)return;n=Math.min(n,sevgi);sevgi-=n}if(n<=0)return;XP+=n;if(XP>=ESIK[SV]){XP=0;buyu()}ciz_ust()}")
kes("function ciz_ust(){","\nfunction kalpler","""let ustSon='';function ciz_ust(){ILER[TR]=[SV,Math.round(XP)];const d={tur:TR,sv:SV,xp:XP,esik:ESIK[SV]||0,yas:SAD[SV],ozel:HUY[TR][0],simge:yer.filter(y=>y.i).length,pencere:yer.filter(y=>y.w0).length,ilerleme:ILER,masaHata:window.masaHata||'',yontem:window.yontem||'',simTop:window.simTop||0,simUst:window.simUst||0,penTop:window.penTop||0},s=JSON.stringify(d);if(s!==ustSon){ustSon=s;window.kopru?.yolla('petDurum',d)}}""")
# masaüstü çizilmez, saydam
kes("function masa(){","\nfunction resimler","function masa(){}")
kes("let DUV;function duvar(){","\nfunction masa","")
# tosla hedefleri gerçek
kes("l=[...ikon,pencere].filter(","h=sec(l.length?l:[pencere])","l=hedefler(),")
r("h=sec(l.length?l:[pencere]),","h=l.length?sec(l):{x:p.x>W/2?W*.2:W*.8,y:ZEMIN-60*s,w:2,h:60,bos:1},")
r("function*toslaS(){","const hedefler=()=>[...ikon.filter(i=>i.g),...pen.filter(q=>q.x>150||q.x+q.w<W-150)].filter(h=>{const y=ZEMIN-(h.y+Math.min(h.h,70)*.55);return y<560*S()&&y>-20});\nfunction*toslaS(){")
r("const at=h===pencere?.45:1;","const at=h.pen?.45:1;")
r("return a.y-b.y<=ey","return a.y-b.y<=ey",0)
r("if(a.y-b.y<=ey&&dx<=ex)","if(a.y-b.y<=(b.w0?620*S():ey)&&dx<=ex)")
r("const l=yer.filter(y=>!y.z&&y!==p.yer&&yolBul(y)?.length);","const l=yer.filter(y=>!y.z&&y!==p.yer&&y.y>105*S()&&yolBul(y)?.length);")
# parkur ve çağırma
r("function*gezS(){","""function*parkurS(){yas(kendi());const s=S(),gor=new Set();let say=0;p.kulH=-.2;p.bak=[W/2,ZEMIN-300];yield*bekle(.4);p.kulH=0;p.bak=null;
 for(let n=0;n<24;n++){const bu=p.yer;if(!bu)break;const ad=yer.filter(y=>y.i&&!gor.has(y)&&y!==bu&&y.y>80*s&&yer.includes(y)).map(y=>{const mx=y.x+y.w/2,dy=p.y-y.y,dx=Math.abs(mx-p.x);return{y,mx,dy,dx,p:bu.z?-y.y*.4+dx*.5:Math.hypot(dx,dy)-(dy>0?40:0)}}).filter(q=>q.dy<=330*s&&(bu.z||q.dx<=430*s));if(!ad.length)break;ad.sort((a,b)=>a.p-b.p);const q=ad[0];gor.add(q.y);
  if(bu.z){const k=q.mx<130?1:q.mx>W-130?-1:p.x>q.mx?1:-1;yield*git(q.mx+k*105*s,165);if(!yer.includes(q.y))continue}yield*zipla(q.mx,q.y.y,q.y,{bek:say?.16:.3,tep:(q.dy>0?26:34)*s});say++;yield*bekle(.06)}
 p.mod='dur';if(say>1){p.goz='mutlu';p.sev=1.4;kalpler(4);yield*zipla(p.x+p.yon*.1,p.y,p.yer||yer[0],{bek:.1,tep:40*s});p.goz=null;kazan(4+say*2)}else p.yr=.25;yield*otur(1.4);p.yr=0}
let KOMSU={sol:false,sag:false};
/* öbür ekrana yürüyerek geçer: kenardan çıkar, komşu ekranın kenarından girer */
function*gecS(yon,zorla){yas(kendi());yield*yere();const va=[KOMSU.sol&&-1,KOMSU.sag&&1].filter(Boolean);yon=va.includes(yon)||zorla&&yon?yon:sec(va.length?va:[0]);if(!yon){p.yr=.25;yield*otur(1.2);p.yr=0;return}yield*git(yon>0?W-60:60,150);yield*don(yon);p.mod='dur';p.vx=yon*60*S();const hiz=130*S();for(let k=0;k<4&&(yon>0?p.x<W+75*S():p.x>-75*S());k+=DT){p.vx+=kis(yon*hiz-p.vx,-300*DT,300*DT);p.x+=p.vx*DT;yield}
 window.geldi=null;p.gec=1;window.kopru?.yolla('gec',{yon});for(let k=0;k<2.5&&!window.geldi;k+=DT)yield;const v=window.geldi||{iptal:1};if(!v.iptal){for(let k=0;k<1&&innerWidth!==v.W;k+=DT)yield;yer=[yer[0]];boyut();resim=[];p.x=yon>0?-75*S():W+75*S()}else{p.yon=-yon;yon=-yon}p.y=ZEMIN;p.yer=yer[0];B.kuy=[];p.vx=yon*hiz;for(let k=0;k<4&&(yon>0?p.x<130*S():p.x>W-130*S());k+=DT){p.x+=p.vx*DT;yield}p.gec=0;while(Math.abs(p.vx)>6){p.vx*=1-DT*5;p.x+=p.vx*DT;yield}p.vx=0;p.bak=[W/2,ZEMIN-200];yield*bekle(.9);p.bak=null}
function*gelS(){yield*yaninaS();p.sev=1;kalpler(2)}
function*gezS(){""")
r("const SEN={ciz:()=>cizS(),","const SEN={parkur:parkurS,gel:gelS,gec:gecS,ciz:()=>cizS(),")
r("const l=['ciz','tirman','tirman','ozel','ozel','pipo','cay','salla','uyu']","const sk=yer.filter(y=>y.i).length,l=[...(CIZSIN?['ciz']:[]),'tirman',...(sk>2?['parkur','parkur']:['tirman']),'ozel','ozel','pipo','cay','salla',...(gece()?['uyu','uyu','uyu']:[]),...(!oy&&fareHedef(8)?['fare','fare']:[]),...(KOMSU.sol||KOMSU.sag?['gec']:[])]")
r("function karar(){sifirla();","function karar(){const ara0={sakin:[7,20],normal:[1.5,6],yaramaz:[0,1]}[HAREKET]||[1.5,6];if(!p.dinlendi&&ara0[1]>1.2&&p.yer){p.dinlendi=1;sifirla();yas(kendi());return dinlenS(R(...ara0))}p.dinlendi=0;sifirla();")
r("function*yaninaS(){","function*dinlenS(s){p.mod=Math.random()<.7?'otur':'dur';for(let k=0;k<s;){const b=R(1.2,3);p.yr=Math.random()<.3?R(-.2,.2):0;p.bak=Math.random()<.4?[p.x+R(-300,300),p.y-R(20,300)]:null;yield*bekle(b);k+=b}p.yr=0;p.bak=null}\nfunction*yaninaS(){")
# etkileşim: yalnız petin üstündeyken tıklanır
i=t.index("const sc=document.getElementById('tur')");j=t.index("window.test={B,",i);t=t[:i]+t[j:]
r("ciz_ust()},tur:k=>{TR=k;B.kuy=[]}","ciz_ust()},tur:turSec")
r("c.style.cursor=bas?'grabbing':ustunde(e)?'grab':'default';","{const u=!!bas||ustunde(e);if(u!==window.ustu){window.ustu=u;window.kopru?.yolla('tikla',u)}c.style.cursor=bas?'grabbing':u?'grab':'default'}")
r("if(p.mod==='tut'){p.fvx=ara(p.fvx||0,vx,.4);","if(p.mod==='tut'&&!p.gec&&((e.clientX>W+12&&KOMSU.sag)||(e.clientX<-12&&KOMSU.sol))){p.gec=1;window.geldi=null;window.kopru?.yolla('gec',{yon:e.clientX<0?-1:1,tut:1});setTimeout(()=>{if(!window.geldi)p.gec=0},1500);return}if(p.mod==='tut'){p.fvx=ara(p.fvx||0,vx,.4);")
r("else{p.sev=1.7;kalpler(5);kazan(6);","else{p.sev=1.7;kalpler(5);p.istek=1;kazan(2);")
r("function*oksaS(){","function*oksaS(){p.istek=1;")
r("esya:null,egim:0,","esya:null,egim:0,istek:0,gec:0,")
r("if(ustunde(e)){bas={x:e.clientX","if(ustunde(e)){tutBasla();bas={x:e.clientX")
i=t.index("document.getElementById('alt').onclick");j=t.index("</script>",i)
t=t[:i]+r"""c.addEventListener('mouseleave',()=>{if(!bas&&window.ustu){window.ustu=false;window.kopru?.yolla('tikla',false)}});
/* ---- gerçek masaüstü ---- */
function dusur(){p.yer=null;p.hava=true;p.vx=p.vx||0;p.vy=0;basla(function*(){p.bak=[p.x,p.y-100];yield*bekle(.5);p.bak=null})}
function masaGeldi(m){window.masaHata=m.hata;window.yontem=m.yontem;window.simTop=(m.i||[]).length;window.penTop=(m.p||[]).length;const yeni=[],eski=new Map(yer.map(y=>[y.id,y]));ikon=[];pen=[];
 const kapali=(X,Y,z)=>{for(let i=0;i<z;i++){const q=m.p[i];if(X>q.x&&X<q.x2&&Y>=q.y&&Y<q.y2)return true}return false};
 const tum=(m.p||[]).length;let ustu=0;ikonHep=(m.i||[]).filter(q=>q.k&&q.x+24>0&&q.x+24<W&&q.y>-30&&q.y<ZEMIN).map(q=>({k:q.k,x:q.x+(q.w||48)/2,y:q.y,w:q.w||48}));for(const q of m.i||[]){const en=q.w||48;if(q.y<-30||q.y>=ZEMIN-14||q.x+en/2<0||q.x+en/2>W)continue;const ust0=88*S(),yy=q.y+1<ust0?Math.min(ust0,q.y+84):q.y+1;if(q.g!==2&&kapali(q.x+en/2,q.y+22,tum)){ustu++;continue}const id='i'+Math.round(q.x)+','+Math.round(q.y),o=eski.get(id)||{id,i:{x:q.x+(en-48)/2,y:q.y,w:48,h:48,g:1,s:0,ox:0,vx:0,ro:0,vr:0}};ikon.push(o.i);Object.assign(o,{x:q.x+(en-60)/2,w:60,y:yy,k:q.k});yeni.push(o)}
 (m.p||[]).forEach((q,z)=>{pen.push({pen:1,x:q.x,y:q.y,w:q.x2-q.x,h:q.y2-q.y,s:0,ox:0,vx:0,ro:0,vr:0});if(!PENCEREDE||q.z||q.y<82*S()||q.y>ZEMIN-70)return;let en=null,b=null;const son=Math.min(W,q.x2),A=16;for(let X=Math.max(0,q.x)+6;X<=son+A;X+=A){const ac=X<son-4&&!kapali(X,q.y+2,z);if(ac&&b===null)b=X;if(!ac&&b!==null){if(!en||X-b>en[1]-en[0])en=[b,X];b=null}}if(!en||en[1]-en[0]<150)return;const id='w'+q.id,o=eski.get(id)||{id,w0:1};if(o.sx!==undefined){o.dx=q.x-o.sx}o.sx=q.x;Object.assign(o,{x:en[0],w:en[1]-en[0],y:q.y});yeni.push(o)});
 yer=[yer[0],...yeni];const y=p.yer;if(y&&!y.z&&!p.hava&&p.mod!=='tut'){if(!yer.includes(y))dusur();else{if(y.dx)p.x+=y.dx;p.y=y.y;if(p.x<y.x-14||p.x>y.x+y.w+14)dusur()}}for(const q of yer)q.dx=0;window.simUst=ustu;ciz_ust();if(window.goster>performance.now())cerceve()}
let pen=[];
/* gördüğü basamakları ekranda kısa süre çerçeveler */
function cerceve(){let k=document.getElementById('cer');if(!k){k=document.createElement('div');k.id='cer';k.style.cssText='position:absolute;inset:0;pointer-events:none;font:600 13px system-ui;color:#fff';document.body.append(k)}k.textContent='';for(const q of yer.slice(1)){const d=document.createElement('div');d.style.cssText=`position:absolute;left:${q.x}px;top:${q.y}px;width:${q.w}px;height:${q.i?50:6}px;border-top:4px solid ${q.i?'#ffb765':'#5fd0e6'};background:${q.i?'rgba(255,183,101,.28)':'rgba(95,208,230,.25)'}`;k.append(d)}const n=document.createElement('div');n.textContent=`Gördüğüm: ${yer.filter(q=>q.i).length} simge (turuncu), ${yer.filter(q=>q.w0).length} pencere (mavi)`;n.style.cssText='position:absolute;left:50%;top:24px;transform:translateX(-50%);background:#132a31;padding:8px 14px;border-radius:8px';k.append(n)}
function turSec(k){if(!TUR[k])return;if(k!==TR){TR=k;[SV,XP]=ILER[k]||[0,0];B.kuy=[];p.yas='';puf(p.x,p.y-45*S(),24,1.6);basla(function*(){yas(kendi());p.sev=1.5;yield*otur(.9)})}ciz_ust()}
const K=window.kopru;if(K){K.dinle('ayar',a=>{BUYUT=kis(+a.boy||1,.5,2);YATVAR=a.yatak!==false;{const r=a.renkler||{};for(const k in TUR)if(renkKur(k,r[k])&&k===TR&&window.hazir)puf(p.x,p.y-45*S(),20,1.4)}CIZSIN=!!a.resim;PENCEREDE=!!a.pencere;HAREKET=a.hareket;KARE=a.hafif?30:60;if(!window.hazir){ILER=a.ilerleme||{};TR=TUR[a.tur]?a.tur:'keci';[SV,XP]=ILER[TR]||[0,0];p.yas=kendi();A={...YAS[p.yas]};p.x=W*.7;p.y=-60;p.hava=true;p.yer=null;p.vx=-60;p.vy=0;window.hazir=1;basla(function*(){yield*otur(1)});ciz_ust()}else turSec(a.tur)});
 K.dinle('masa',m=>{if(window.hazir)masaGeldi(m)});K.dinle('dur',v=>{window.DUR=v?1:0;if(v)x.clearRect(0,0,W,H)});
 K.dinle('komsu',k=>{KOMSU=k||KOMSU;if(k&&k.yatak&&!(yt&&yt.el)){YAT=k.yatak;if(yt)yt.tasi=0}});K.dinle('geldin',v=>{window.geldi=v;gecti=1;if(!v.iptal){let n=0;const b=()=>{if(innerWidth!==v.W&&n++<15)return setTimeout(b,16);let r=4;const s=()=>--r?requestAnimationFrame(s):(x.clearRect(0,0,W,H),kare(),window.kopru?.yolla('cizildi'));s()};setTimeout(b,16)}if(v.komsu){KOMSU=v.komsu;if(v.komsu.yatak)YAT=v.komsu.yatak}if(v.fx!==undefined)fare={x:v.fx,y:v.fy};if(v.tut&&!v.iptal){const k=()=>{if(innerWidth!==v.W&&k.n++<20)return setTimeout(k,16);boyut();yer=[yer[0]];p.gec=0;if(bas){p.x=kis(v.fx+bas.dx,40,W-40);p.y=kis(v.fy+bas.dy,90,ZEMIN)}};k.n=0;k()}});
 K.dinle('hareket',k=>{if(k.startsWith('gecgel')){const yn=+k.split(':')[1]||1;basla(function*(){yield*gecS(yn,1);yield*yaninaS()});p.istek=1;return}if(k==='sil'){resim=p.kalem?[p.r]:[];return}if(k==='bastan'){ILER[TR]=[0,0];SV=0;XP=0;basla(function*(){p.yas='';yas('bebek');yield*otur(1)});ciz_ust();return}if(!SEN[k]||!acik(k)||p.mod==='tut'||(k==='pipo'&&p.mod==='koltuk'))return;p.son1=k;p.dinlendi=0;basla(SEN[k]);p.istek=1})}
/* tutulduğu ve uçtuğu sürece en önde */
function tutBasla(){if(!window.tutus){window.tutus=1;ORTU=0;window.kopru?.yolla('tutus',1)}}
/* ekran değişince basamakları yeniden iste; arada bir de tazele */
let gecti=0,taze=0;setInterval(()=>{if(gecti&&!p.gec){gecti=0;window.kopru?.yolla('masaIste')}else if(++taze%8===0&&!window.DUR&&!p.gec)window.kopru?.yolla('masaIste')},350);
setInterval(()=>{if(window.tutus&&!bas&&p.mod!=='tut'&&!p.hava&&!(oy&&oy.el)){window.tutus=0;window.kopru?.yolla('tutus',0)}},400);
/* fare bilgisi okuyucudan gelir: pencere arkadayken de tutma, taşıma, bırakma şaşmaz */
{const M=c['onpointermove'],D=c['onpointerdown'],U=c['onpointerup'];let son=null,b0=0;c['onpointermove']=e=>{if(!window.yf)M(e)};c['onpointerdown']=e=>{if(!window.yf)D(e)};c['onpointerup']=e=>{if(!window.yf)U(e)};c['onpointercancel']=e=>{if(!window.yf)U(e)};
 /* pet öndeyse altındaki uygulama engel değil; menü ve pano engel */
 const benimMi=f=>f[3]===1||f[3]===0&&!!window.ONDE;
 window.fareGeldi=f=>{window.yfAlt=f?f[3]:1;if(!f){if(yt&&yt.el)yatBirak();if(bas||oy&&oy.el)U({});window.yf=0;b0=0;return}window.yf=1;const[X,Y,b]=f,ac=benimMi(f),iz=(window.yakAc=ac,window.hazir&&!window.DUR&&fareIzle(X,Y)),e={clientX:X,clientY:Y,pointerId:-1};son=f;if(b&&!b0&&ac&&window.hazir&&!window.DUR)D(e);if(bas||oy&&oy.el||yt&&yt.el||ac)M(e);else{fare={x:X,y:Y,t:performance.now()};if(window.ustu){window.ustu=false;window.kopru?.yolla('tikla',false)}}if(!b&&b0)U(e);b0=b};
 setInterval(()=>{if(window.yf&&son&&!bas&&!(oy&&oy.el)&&!window.DUR){const u=!!(yt&&yt.el&&!yt.tasi)||benimMi(son)&&(yatUst({clientX:son[0],clientY:son[1]})||ustunde({clientX:son[0],clientY:son[1]})||!!oyUst({clientX:son[0],clientY:son[1]}));if(u!==!!window.ustu){window.ustu=u;window.kopru?.yolla('tikla',u)}}},120)}
setInterval(()=>{if(!window.DUR&&window.hazir){sevgi=Math.min(40,sevgi+4);kazan(4,1)}},60000);
</script></body></html>
"""
# yaş açma koşulu gösterimi ve kare sınırı
kes("function dongu(z){","\n","function dongu(z){requestAnimationFrame(dongu);if(window.DUR||z-son<1000/KARE-2)return;const dt=Math.min(.05,(z-son)/1000||0);son=z;adim(dt);kare()}requestAnimationFrame(dongu);")
r("let kum","let kum",0)
t=t.replace("U3.kur();UC=1","U3.kur(document.getElementById('u'));U3.kalite(2);UC=1")
kes("function resimler(){","\nlet UC=null","""function resimler(){for(const e of[...RES.children])if(!resim.some(r=>r.cv===e))e.remove();for(const r of resim){const D=1.5,g=r.b*3.2;if(!r.cv){r.cv=document.createElement('canvas');r.cv.width=r.cv.height=Math.ceil(g*D);r.cv.style.cssText=`width:${g}px;height:${g}px;transform:translate(${(r.x-g/2)|0}px,${(r.y-g/2)|0}px)`;r.c=r.cv.getContext('2d');r.c.scale(D,D);r.c.translate(g/2,g/2);r.m=0;RES.append(r.cv)}
 const son=Math.min(r.n,nokta(r)),c=r.c;while(r.m<son){let n=r.m,k;for(k of r.k){if(n<k[1].length-1)break;n-=k[1].length-1}const i=Math.floor(n+1e-6),f=n-i,g2=Math.min(1-f,son-r.m,1),a=k[1][i],b=k[1][i+1];if(!b)break;const L=Math.hypot(b[0]-a[0],b[1]-a[1])*r.b*g2,kal=k[2]*r.b/62,ad=Math.max(1,Math.ceil(L/1.3));c.fillStyle=k[0];for(let q=0;q<ad;q++){const o=f+g2*q/ad,u=(a[0]+(b[0]-a[0])*o)*r.b,v=(a[1]+(b[1]-a[1])*o)*r.b;for(let w=0;w<11;w++){const y=Math.random()*6.283,z=Math.sqrt(Math.random())*kal;c.globalAlpha=R(.5,1)*(1-z/kal*.35);c.fillRect(u+Math.cos(y)*z,v+Math.sin(y)*z,R(.6,1.5),R(.6,1.5))}}r.m+=Math.max(g2,1e-4)}
 if(r.son){const o=Math.max(0,Math.min(1,(60-(t-r.son))/4)).toFixed(2);if(r.op!==o)r.cv.style.opacity=r.op=o}}}""")
kes("function keci(){if(!UC)","\nfunction kare()","""function keci(){if(!I)return;if(!UC){keci2();return}const kl=p.mod==='koltuk',s=kl?KS():I.s,yk=p.yer&&!p.hava?0:Math.max(0,ZEMIN-p.y),k=p.gom?0:kis(1-yk/420,0,1),r=(kl?84:36)*s*(.6+.4*k)*1.25/50;GOL.style.transform=`translate(${p.x.toFixed(1)}px,${((p.yer&&!p.hava?p.y:ZEMIN)+1).toFixed(1)}px) scale(${r.toFixed(2)},${(r*.8).toFixed(2)})`;GOL.style.opacity=k.toFixed(2);U3.ciz(x);
 const q=window.BASY;if(p.sers&&q)for(let i=0;i<4;i++){const k=t*4+i*1.57;yildiz(p.x+q[0]+Math.cos(k)*30*s,p.y+q[1]-30*s+Math.sin(k)*8*s,5.5*s)}
 if(p.mod==='uyu'&&p.goz==='kapa'){x.fillStyle='#fff6e6';for(let i=0;i<3;i++){const k=(t*.45+i/3)%1;x.globalAlpha=Math.sin(k*3.14)*.9;x.font=`700 ${(11+k*11)*s}px system-ui`;x.fillText('z',p.x+p.yon*(34+k*20)*s,p.y-(56+k*46)*s)}x.globalAlpha=1}}""")
kes("function kare(){","\n","var fxVar=1;function kare(){const fx=!UC||duman.length||toz.length||alev.length||yazi.length||kalp.length||p.yu||p.sers||(p.mod==='uyu'&&p.goz==='kapa');if(fx||fxVar)x.clearRect(0,0,W,H);fxVar=fx;resimler();yatCiz();keci();oyCiz();if(fx)efekt();for(const k of kalp)if(k.g>0){x.globalAlpha=Math.max(0,k.o);x.fillStyle='#ff7f92';kalpSekil(k.x,k.y,k.b)}x.globalAlpha=1}")
# örtülüyse çizme, sakinken az çiz, zorlanıyorsa ayrıntıyı düşür
kes("function dongu(z){","\n","""let KALITE=2,ORTU=0,olc=[],gosterFps=0,fpsN=0,fpsT=0;
function dongu(z){if(window.DUR){son=z;setTimeout(()=>requestAnimationFrame(dongu),400);return}if(ORTU){const dt=Math.min(.25,(z-son)/1000||0);son=z;adim(dt);yatCiz();setTimeout(()=>requestAnimationFrame(dongu),yt&&yt.el?16:200);return}
 requestAnimationFrame(dongu);const sakin=!p.hava&&!p.kol&&!p.kalem&&Math.abs(p.vx)<4&&!alev.length&&!(oy&&(oy.el||oy.vx||oy.vy)),hed=Math.min(KARE,p.mod==='uyu'?20:sakin?30:60);if(z-son<1000/hed-3)return;const ara1=z-son;son=z;fpsN++;if(z-fpsT>2000){gosterFps=Math.round(fpsN*1000/(z-fpsT));fpsN=0;fpsT=z;window.fpsHed=hed}
 if(hed===60&&ara1<400){olc.push(ara1);if(olc.length>=50){const o=olc.sort((a,b)=>a-b)[35];olc=[];if(o>25){if(KALITE>0){KALITE--;U3.kalite(KALITE)}else KARE=30;window.kopru?.yolla('tani',taniMetni())}}}
 adim(Math.min(.05,ara1/1000||0));kare()}requestAnimationFrame(dongu);
const taniMetni=()=>({fps:gosterFps,kal:KALITE,kart:UC?U3.kart().replace(/^ANGLE \\\\(|\\\\)$/g,'').slice(0,80):'2B'});setInterval(()=>{if(!window.DUR&&!ORTU)window.kopru?.yolla('tani',taniMetni())},5000);""")
i=t.index("/* ---- yönetim ---- */");t=t[:i]+open('oyuncak.js').read()+t[i:];kes('function*uyuS(){','\n','');t=t.replace('/* ---- yönetim ---- */',open('yatak.js').read()+open('merak.js').read()+open('fare.js').read()+open('bakim.js').read()+'/* ---- yönetim ---- */',1)
r("topAdim();if(p.mod==='tut')","topAdim();oyAdim();if(p.mod==='tut')")
r("SEN={parkur:parkurS,","SEN={oyuncak:oynaS,parkur:parkurS,")
r("GEREK={ciz:0,","GEREK={oyuncak:0,ciz:0,")
r("const ara0={sakin","if(oy&&oy.tur===TR&&p.yer&&p.son1!=='oyuncak'){sifirla();p.son1='oyuncak';return oynaS()}const ara0={sakin")
r("const u=!!bas||ustunde(e);","const u=!!bas||!!(oy&&oy.el)||ustunde(e)||oyUst(e);if(oy&&oy.el){oy.x=kis(e.clientX,20,W-20);oy.y=kis(e.clientY,20,ZEMIN-oy.f.r*S());oy.vx=ara(oy.vx,vx,.45);oy.vy=ara(oy.vy,vy,.45);oy.zt=T}")
r("c.onpointerdown=e=>{","c.onpointerdown=e=>{if(oyUst(e)){tutBasla();oy.el=1;oy.vx=oy.vy=0;oy.hav=0;oy.ku=0;c.setPointerCapture(e.pointerId);if(!p.hava&&p.mod!=='koltuk'){p.son1='oyuncak';basla(oynaS);p.istek=1}return}")
r("c.onpointerup=c.onpointercancel=()=>{","c.onpointerup=c.onpointercancel=()=>{if(oy&&oy.el){oy.el=0;if(performance.now()-(oy.zt||0)>120)oy.vx=oy.vy=0;const m=oy.tur==='panda'?420:1100;oy.vx=kis(oy.vx,-m,m);oy.vy=kis(oy.vy,-m,m);if(oy.tur==='tilki'&&Math.abs(oy.vx)>180)oy.hav=2.4;if(oy.tur==='kedi')oy.ku=5;if(Math.hypot(oy.vx,oy.vy)>130)firlatildi();return}")
r("if(k!==TR){TR=k;","if(k!==TR){oyKaldir();TR=k;")
r("if(k==='sil'){","if(k==='oyuncak'){oy?oyKaldir():oyCikar();return}if(k==='sil'){")
r("ozel:HUY[TR][0],","ozel:HUY[TR][0],oyAd:OYAD[TR],oyVar:!!oy,")
r("KARE=a.hafif?30:60;","KARE=a.hafif?30:60;if(UC&&a.hafif&&KALITE>1){KALITE=1;U3.kalite(1)}else if(UC&&a.hafif===false&&window.hafifti){KALITE=2;U3.kalite(2)}window.hafifti=a.hafif;")
# pencereler petin önündeyse örtü denetimi
r("window.simUst=ustu;","window.simUst=ustu;const ort=(X,Y)=>(m.p||[]).some((q,i)=>(i===0||q.z)&&X>q.x&&X<q.x2&&Y>=q.y&&Y<q.y2);ORTU=window.ONDE||m.on||window.tutus||p.hava||p.mod==='tut'?0:(()=>{const s=S()*1.3,n=[[0,-10],[-45,-60],[45,-60],[0,-60],[-45,-12],[45,-12],[0,-120],[-80,-30],[80,-30]];const o=n.every(q=>{const X=p.x+q[0]*s,Y=p.y+q[1]*s;return X<0||X>=W||Y<0||Y>=H||ort(X,Y)});if(o)return 1;return 0})();")
r("K.dinle('komsu',","K.dinle('fare',f=>window.fareGeldi(f));K.dinle('goster',()=>{window.goster=performance.now()+8000;cerceve();setTimeout(()=>{document.getElementById('cer')?.remove()},8000)});K.dinle('olay',olayGeldi);K.dinle('salR',v=>{salR[v.k]=v.url});K.dinle('onde',v=>{window.ONDE=v;if(v)ORTU=0});K.dinle('komsu',")
# fırlatınca hızını koruyup öbür ekrana uçar; komşu ekran yoksa kenardan seker
kes("function*dusS(){","y??=yer[0];","""function*dusS(){p.hava=true;p.yer=null;p.mod='dur';let y=null;for(let k=0;k<6;k+=DT){yield;const y0=p.y;p.vy+=YCK()*DT;p.x+=p.vx*DT;p.y+=p.vy*DT;const yn=p.x>W-40?1:p.x<40?-1:0;
  if(yn&&p.vx*yn>0){if(yn>0?KOMSU.sag:KOMSU.sol){if(yn>0?p.x>W+34*S():p.x<-34*S()){window.geldi=null;p.gec=1;window.kopru?.yolla('gec',{yon:yn,uc:1});for(let q=0;q<1.5&&!window.geldi;q+=DT)yield;const v=window.geldi||{iptal:1};if(v.iptal){p.x=yn>0?W-42:42;p.vx*=-.5}else{for(let q=0;q<1&&innerWidth!==v.W;q+=DT)yield;yer=[yer[0]];boyut();resim=[];B.kuy=[];p.x=yn>0?-34*S():W+34*S();p.y=kis(p.y+(v.dy||0),60,ZEMIN-2)}p.gec=0;continue}}else{p.x=yn>0?W-40:40;p.vx*=-.5;B.vsq=2}}
  if(p.vy>0&&p.x>0&&p.x<W){y=yer.filter(q=>q.y>=y0-3&&q.y<=p.y&&p.x>q.x-6&&p.x<q.x+q.w+6).sort((a,b)=>a.y-b.y)[0]||(p.y>=ZEMIN?yer[0]:null);if(y)break}else if(p.y>=ZEMIN){p.y=ZEMIN-1;p.vy=0}}
 p.x=kis(p.x,40,W-40);""")
r("function yolBul(h){const[ex,ey]=ERIM(),","function yolBul(h){const y=yolBul1(h,0);return y||yolBul1(h,1)}\nfunction yolBul1(h,buyuk){const[ex,ey0]=ERIM(),ey=buyuk?1400:ey0,")
r("if(a.y-b.y<=(b.w0?620*S():ey)&&dx<=ex)","if(a.y-b.y<=(b.w0?Math.max(ey,620*S()):ey)&&dx<=ex)")
r(".filter(q=>q.dy<=330*s&&(bu.z||q.dx<=430*s));if(!ad.length)break;",".filter(q=>(bu.z||q.dy<=330*s)&&(bu.z||q.dx<=430*s));if(!ad.length)break;")
r("p.x=kis(e.clientX+bas.dx,40,W-40);p.y=kis(e.clientY+bas.dy,90,ZEMIN)","p.x=kis(e.clientX+bas.dx,16,W-16);p.y=kis(e.clientY+bas.dy,46,ZEMIN)")
r("y.y>105*S()&&yolBul","y.y>80*S()&&yolBul");r("q.y>80*s&&yer.includes","q.y>80*s&&yer.includes") if 0 else None
r("n.style.cssText='position:absolute;left:50%","k.style.boxShadow='inset 0 0 0 4px #ff6f7d';n.textContent+=` · alan ${W}×${H}`;n.style.cssText='position:absolute;left:50%")
t=t.replace('c.setPointerCapture(e.pointerId)','e.pointerId>=0&&c.setPointerCapture(e.pointerId)')
r("const u=!!bas||!!(oy&&oy.el)||ustunde(e)||oyUst(e);","if(yt&&yt.el)yatTasi(e.clientX);const u=!!bas||!!(oy&&oy.el)||ustunde(e)||oyUst(e)||!!(yt&&yt.el)||yatUst(e);")
r("c.onpointerdown=e=>{if(oyUst(e))","c.onpointerdown=e=>{if(yatTutulur(e)){yatTut(e.clientX);return}if(oyUst(e))")
r("c.onpointerup=c.onpointercancel=()=>{","c.onpointerup=c.onpointercancel=()=>{if(yt&&yt.el){yatBirak();return}")
r("p.vx=a;p.vy=b;p.sen=dusS()","p.vx=a;p.vy=b;p.birakti=1;p.sen=dusS()")
r("function karar(){","function karar(){if(p.yer&&p.yer.yv){sifirla();return yataktanCik()}if(p.birakti){p.birakti=0;if(YATVAR&&UC&&YAT.burada&&p.yer&&p.yer.z&&Math.abs(p.x-yatX())<62*S()){sifirla();p.son1='uyu';return uyuS()}}")
r("if(h)yield*dusS();yield*g()","if(h)yield*dusS();if(p.yer&&p.yer.yv&&g!==oksaS&&g!==uyuS)yield*yataktanCik();yield*g()")
r("istek:0,gec:0,","istek:0,gec:0,yatGit:0,uykuda:0,merakta:0,fareOy:0,asili:0,")
r("if(k==='oyuncak'){","if(k==='yatakgel'){YAT.x=p.x/W;yatKaydet();return}if(k==='oyuncak'){")
r("function*parkurS(){",'''/* açık pencerenin üst kenarında gezer, oturur, aşağı bakar */
function*kenardaGez(){const h=p.yer;if(!h||!h.w0)return;for(let i=0;i<2+Math.random()*3;i++){if(p.yer!==h||!yer.includes(h))return;const a=h.x+34,b=h.x+h.w-34;yield*git(R(a,b),R(44,72));if(p.yer!==h)return;if(Math.random()<.55){p.mod='otur';p.bak=[p.x+p.yon*90*S(),p.y+170*S()];p.ye=7;yield*bekle(R(1.6,3.6));p.ye=0;p.bak=null;p.mod='dur'}else{p.bak=[p.x+R(-200,200),p.y-R(20,200)];yield*bekle(R(.5,1.4));p.bak=null}}kazan(3)}
function*pencereS(){yas(kendi());const l=yer.filter(y=>y.w0&&y!==p.yer&&yolBul(y)?.length);if(!l.length){if(p.yer&&p.yer.w0)return yield*kenardaGez();p.yr=.25;p.bak=[W/2,ZEMIN-300];yield*bekle(1.1);p.yr=0;p.bak=null;return}yield*cikS(Math.random()<.7?l[0]:sec(l));p.mod='dur';p.sev=.8;yield*bekle(.4);yield*kenardaGez()}
function*parkurS(){''')
r("SEN={oyuncak:oynaS,","SEN={fare:fareOyunS,pencere:pencereS,oyuncak:oynaS,")
r("GEREK={oyuncak:0,","GEREK={fare:0,pencere:0,oyuncak:0,")
r("function karar(){if(p.yer&&p.yer.yv)","function karar(){if(p.yer&&p.yer.w0&&!p.birakti&&!p.kenar&&Math.random()<.6){sifirla();yas(kendi());p.kenar=1;return kenardaGez()}p.kenar=0;if(p.yer&&p.yer.yv)")
r("(CIZSIN?['ciz']:[]),","(CIZSIN?['ciz']:[]),...(yer.some(y=>y.w0)?['pencere','pencere','pencere']:[]),")
r("else{x.fillStyle=q.kar?","else if(q.kagit!==undefined){x.save();x.translate(q.x,q.y);x.rotate(q.kagit+t*5);x.scale(1,Math.cos(t*7+q.kagit));x.fillStyle=q.renk;x.fillRect(-7,-9,14,18);x.fillStyle='rgba(60,80,110,.35)';for(const v of[-5,-1,3])x.fillRect(-4,v,8,1.4);x.restore()}else{x.fillStyle=q.kar?")
r("function sifirla(){","function sifirla(){salla(0,0);")
r("function karar(){if(p.yer&&p.yer.w0","function karar(){if(p.kovala){const e=performance.now()-p.kovala<6000&&oy&&!oy.el&&oy.tur===TR;p.kovala=0;if(e){sifirla();return yakalaS()}}if(olayVar()&&!p.birakti){sifirla();return merakS()}if(!p.birakti&&!oy&&!(p.yer&&p.yer.yv)&&sekerleme()){sifirla();p.son1='uyu';return uyuS(R(130,210))}if(p.yer&&p.yer.w0")
# bakım sisteminin sayfaya bağlandığı yerler
import json
for a_,b_ in json.load(open('bakim_yama.json')):r(a_,b_)
open('../uygulama/pet.html','w').write(t)
s=re.findall(r'<script>(.*?)</script>',t,re.S)[-1];open('3b/kontrol.js','w').write(s)
