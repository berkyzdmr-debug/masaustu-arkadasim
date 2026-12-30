import re
L=open('v6.html').read().split('\n')
al=lambda a,b:'\n'.join(L[a-1:b])
mot=open('motor.js').read(); czz=open('ciz.js').read()
mot=open('resimler.js').read()+mot+'\n'+open('renk.js').read()
t='\n'.join([al(1,26),al(27,27),al(28,57),mot,al(99,103),'let alev=[];',al(125,127),czz,al(170,211),al(219,220),al(222,len(L))])
def r(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:90]); t=t.replace(a,b)
r("p=window.p={x:W*.48,y:ZEMIN,yon:1,d:'dur',s:1,yer:yer[0],vy:0,sev:0,ez:0,yas:'bebek'}","p=window.p={x:W*.48,y:ZEMIN,yon:1,mod:'dur',yer:yer[0],vx:0,vy:0,sev:0,yas:'bebek'}")
i=t.index("if(window.p){"); j=t.index("}}}",i) if t.find("}}}",i)>0 else 0
i2=t.index("\n",i); print(t[i:i2])
t=t[:i]+"if(window.p&&window.test){sifirla();p.hava=true;p.yer=null;p.x=kis(p.x,60,W-60);p.y=Math.min(p.y,ZEMIN-2);p.vx=0;p.vy=0;p.sen=dusS()}}"+t[i2:]
r("y:ZEMIN*.42,w:pw","y:ZEMIN*.6,w:pw")
r("h:Math.min(190,ZEMIN*.33)","h:Math.min(180,ZEMIN*.27)")
# ejderha renkleri ve parçaları
r("Y:'#7cc49a',G:'#4f9a77',T:'#3b6b57',B:'#f2b84b',ic:'#ffd9a0'","Y:'#58bd97',G:'#2f8a78',T:'#2a6a5e',B:'#e0567a',ic:'#ffb36b'")
r("if(Q.yun)for(let i=0;i<9;i++){const k=i/9*6.283;l.push([Math.cos(k)*23","if(Q.kanat)l.splice(0,1,[-2,1,28,20],[12,-5,17,17]);if(Q.yun)for(let i=0;i<9;i++){const k=i/9*6.283;l.push([Math.cos(k)*23")
r("Q.kanat&&ici(u,v,12,9,16,12)?[226,240,200]","Q.kanat&&(ici(u,v,16,8,15,17)||ici(u,v,2,17,18,7))?[250,232,186]")
r("if(Q.yun)l.push([-9,-19,7.5,6.5]","if(Q.kanat)l.splice(0,1,[-1,-3,24,20],[1.5,8,18.5,12.5]);if(Q.yun)l.push([-9,-19,7.5,6.5]")
r("if(ici(u,v,1,11,10.5,7.5))return Q.kanat?[226,240,200]","if(ici(u,v,1,11,Q.kanat?13:10.5,Q.kanat?8.5:7.5))return Q.kanat?[250,232,186]")
r(" if(ad==='kuyruk2')"," if(ad==='topkil'||ad==='uckil')s=doku(elips([0,0,4.4,4.4]),[-5,-5,10,10],()=>ad==='uckil'?M:Y,()=>[-1,.5],{tip,golge,boy:4,sik:3});\n if(ad==='kuyruk2')")
r("function uzuv(ad,a,b,c,d){","function uzuv(ad,a,b,c,d,en=1){");r("x.scale(1,(L+5)/27)","x.scale(en,(L+5)/27)")
r(" if(ad==='kuyruk2')"," if(ad==='eklem'||ad==='eklem2')s=doku(elips([0,0,5.6,5.6]),[-6,-6,12,12],()=>K||(ad==='eklem2'?kar(Y,G,.75):Y),()=>[-.3,1],{tip:Q.kanat?'pul':'tuy',golge,boy:3.4,sik:2.4});\n if(ad==='kuyruk2')")
# ejderha yüzgeç kulak
i=t.index("else{x.translate(q*22,-5);x.rotate(q*(.1+kul))"); j=t.index("x.restore()}",i)
t=t[:i]+"else{x.translate(q*20,-4);x.scale(q,1);x.rotate(.05+kul*.8);const P=[[17,-13],[21,-2],[14,8]];x.fillStyle=boya('#ffb36b','#cf4f5c',4,-2,20);x.beginPath();x.moveTo(-2,-7);x.quadraticCurveTo(8,-13,...P[0]);x.quadraticCurveTo(14,-6,...P[1]);x.quadraticCurveTo(13,1,...P[2]);x.quadraticCurveTo(5,8,-2,7);x.fill();x.strokeStyle='#3f9c80';x.lineCap='round';x.lineWidth=2.2;for(const q of P){x.beginPath();x.moveTo(-2,0);x.lineTo(...q);x.stroke()}}"+t[j:]
i=t.index(" if(Q.kanat){x.fillStyle=Q.B;for"); j=t.index("\n",i)
t=t[:i]+" if(Q.kanat)for(const[a,b,u]of[[-6,-20,5],[1,-22,6.5],[8,-20,5]])diken(a,b,-1.571+(a-1)*.05,u)}"+t[j:]
# koltuk: pipo ağza gider gelir
r("cek=kt>1&&e>.7&&e<1.9","cek=kt>1&&e>.75&&e<1.95")
i=t.index("const uz=ver?1:0;"); j=t.index("const px=",i); t=t[:i]+t[j:]
r("const px=p.pu*9,py=-103-sol+p.pu*13;","const px=p.pu*8,py=-103-sol+p.pu*36;")
r("x.save();x.translate(px,py);x.strokeStyle='#2e2320'","x.save();x.translate(px,py);x.rotate(p.pu*.12);x.strokeStyle='#2e2320'")
r("function yumakCiz(){const q=p.yu;if(!q||p.d!=='yumak')return;","function yumakCiz(){const q=p.yu;if(!q)return;")
r("(45-(t-r.son))/4","(60-(t-r.son))/4")
# etkileşim
i=t.index("sc.onchange="); 
t=t[:i]+"""sc.onchange=()=>{const k=p.mod==='koltuk';TR=sc.value;sc.blur();B.kuy=[];puf(p.x,p.y-45*S(),24,1.6);if(!k)basla(function*(){p.sev=1.5;yield*otur(.9)});ciz_ust()};
document.getElementById('buyut').onclick=()=>{if(p.mod==='koltuk'&&SV<4)return;if(SV>=4){SV=0;XP=0;basla(function*(){yield*bekle(.6)});p.yas='';yas('bebek');ciz_ust()}else{XP=0;basla(function*(){p.goz='mutlu';for(let i=0;i<2;i++){p.mod='comel';yield*bekle(.13);yield*zipla(p.x+p.yon*.1,p.y,p.yer||yer[0],{bek:.05,tep:36*S()})}p.goz=null});buyu()}};
window.test={B,basla,SEN,HUY,adim,kare,yeniResim,yas,sifirla,sv:n=>{SV=n;ciz_ust()},tur:k=>{TR=k;B.kuy=[]},A:()=>A,I:()=>I};
const ustunde=e=>{const k=p.mod==='koltuk',g=S()*(k?1:A.ol);return Math.abs(e.clientX-p.x)<(k?95:46)*g&&e.clientY<p.y+8&&e.clientY>p.y-(k?235:104)*g};let bas=null;
c.onpointerdown=e=>{if(ustunde(e)){bas={x:e.clientX,y:e.clientY,dx:p.x-e.clientX,dy:Math.max(0,p.y-e.clientY),t:performance.now()};c.setPointerCapture(e.pointerId)}};
c.onpointermove=e=>{const T=performance.now(),g=Math.max(8,T-(fare.t||T-16));const vx=(e.clientX-fare.x)/g*1000,vy=(e.clientY-fare.y)/g*1000;fare={x:e.clientX,y:e.clientY,t:T};c.style.cursor=bas?'grabbing':ustunde(e)?'grab':'default';
 if(bas){if(p.mod!=='tut'&&Math.hypot(e.clientX-bas.x,e.clientY-bas.y)>6){if(p.mod==='koltuk'){puf(p.x,p.y-80*S(),22,1.9);p.yas=''}sifirla();yas(kendi());p.mod='tut';p.hava=true;p.yer=null;p.vx=p.vy=0}if(p.mod==='tut'){p.fvx=ara(p.fvx||0,vx,.4);p.fvy=ara(p.fvy||0,vy,.4);p.x=kis(e.clientX+bas.dx,40,W-40);p.y=kis(e.clientY+bas.dy,90,ZEMIN)}}};
c.onpointerup=c.onpointercancel=()=>{if(!bas)return;bas=null;if(p.mod==='tut'){const a=kis(p.fvx||0,-900,900),b=kis(p.fvy||0,-900,500);p.mod='dur';p.vx=a;p.vy=b;p.sen=dusS()}else{p.sev=1.7;kalpler(5);kazan(6);if(!p.hava&&p.mod!=='koltuk'){B.vsq=3;if(p.mod==='dur'&&!p.kalem)basla(function*(){p.goz='mutlu';yield*zipla(p.x+p.yon*.1,p.y,p.yer||yer[0],{bek:.08,tep:34*S()});yield*otur(1.4);p.goz=null})}}};
document.getElementById('alt').onclick=e=>{const k=e.target.dataset.k;if(!k||p.mod==='tut')return;if(!acik(k)){yazi.push({x:Math.max(170,Math.min(W-170,p.x)),y:p.y-115*S(),t:-.7,y0:SAD[GEREK[k]]+' olunca açılır',kucuk:1});return}if(k==='sil'){resim=p.kalem?[p.r]:[];return}if(k==='pipo'&&p.mod==='koltuk')return;p.son1=k;basla(SEN[k])};
</script></body></html>
"""
r("p.yas=y;puf(p.x,p.y-38*S(),12)}","p.yas=y}")
r("rx=5.7*g,ry=6.8*g","rx=5.9*g,ry=6.7*g")
r("el(a+.2,b-.3,rx*.56,ry*.62)","el(a+.2,b-.2,rx*.68,ry*.72)")
i=t.index("const s=q<0?-1:1;x.beginPath();x.moveTo(a+s*rx*.9"); j=t.index("}",i); t=t[:i]+t[j:]
r("function koy","function koy") if 0 else None
r("c.style.cursor=bas?'grabbing':ustunde(e)?'grab':'default';\n if(bas)","c.style.cursor=bas?'grabbing':ustunde(e)?'grab':'default';if(!bas&&ustunde(e)){p.oks=(p.oks||0)+Math.min(40,Math.hypot(vx,vy)*g/1000);if(p.okk>0)p.okk=1.1;else if(p.oks>95&&!p.hava&&p.mod!=='koltuk'&&!p.kalem&&!p.serb&&!p.gom&&!p.yu){p.oks=0;basla(oksaS)}}else p.oks=0;\n if(bas)")
r("mod:'dur'});if(p.r","mod:'dur',okk:0,lid:1});if(p.r")
r("function keci(){if(p.mod==='koltuk')return koltuk();if(!I)return;","function keci2(){if(p.mod==='koltuk')return koltuk();if(!I)return;")
r("function kare(){","let UC=null;try{U3.kur();UC=1}catch(e){UC=0}\nfunction keci(){if(!UC)return keci2();if(!I)return;const kl=p.mod==='koltuk',s=kl?KS():I.s,yk=p.yer&&!p.hava?0:Math.max(0,ZEMIN-p.y);if(!p.gom){const k=kis(1-yk/420,.2,1),r=(kl?84:36)*s*(.6+.4*k),y=(p.yer&&!p.hava?p.y:ZEMIN)+1,g=x.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(8,20,26,${.5*k})`);g.addColorStop(.55,`rgba(8,20,26,${.3*k})`);g.addColorStop(1,'rgba(8,20,26,0)');x.save();x.translate(p.x,y);x.scale(r*1.25,r*.24);x.fillStyle=g;x.beginPath();x.arc(0,0,1,0,7);x.fill();x.restore()}\n x.save();if(p.gom){x.beginPath();x.rect(0,0,W,ZEMIN);x.clip()}U3.ciz(x);x.restore();const q=window.BASY;if(p.sers&&q)for(let i=0;i<4;i++){const k=t*4+i*1.57;yildiz(p.x+q[0]+Math.cos(k)*30*s,p.y+q[1]-30*s+Math.sin(k)*8*s,5.5*s)}\n if(p.mod==='uyu'&&p.goz==='kapa'){x.fillStyle='#fff6e6';for(let i=0;i<3;i++){const k=(t*.45+i/3)%1;x.globalAlpha=Math.sin(k*3.14)*.9;x.font=`700 ${(11+k*11)*s}px system-ui`;x.fillText('z',p.x+p.yon*(34+k*20)*s,p.y-(56+k*46)*s)}x.globalAlpha=1}}\nfunction kare(){")
r("I.agiz=I.w(bas[0]+c,bas[1]+d)}","I.agiz=I.w(bas[0]+c,bas[1]+d);if(window.AGIZ&&UC)I.agiz=[p.x+AGIZ[0],p.y+AGIZ[1]]}")
r("tip??=sec(Object.keys(CIZIM).filter(q=>q!==p.sonR));p.sonR=tip;","tip??=resimSec();")
r("x:p.x+ex*s,y:p.y+ey*s,","x:p.x+(window.DUMAN&&UC?DUMAN[2]:ex*s),y:p.y+(window.DUMAN&&UC?DUMAN[3]-4:ey*s),")
r("x:p.x-14*s,y:p.y-99*s,","x:p.x+(window.DUMAN&&UC?DUMAN[0]:-14*s),y:p.y+(window.DUMAN&&UC?DUMAN[1]:-99*s),")
r("x:p.x-34*s,y:p.y-112*s,","x:p.x+(window.DUMAN&&UC?DUMAN[0]-14*s:-34*s),y:p.y+(window.DUMAN&&UC?DUMAN[1]-8*s:-112*s),")
i=t.index('<script>');t=t[:i]+'<script>'+open('u3.min.js').read().replace('</script','<\\/script')+'</script>\n'+t[i:]
open('balcony_onizleme.html','w').write(t)
