/* telefonda pet: küçük pencere peti izler, dokunuş pete fare gibi verilir */
{const K=()=>DUNYA?DUNYA.k:1;let son='',basili=0,tikT=0,bx=0,by=0,oyT=0,buyuk=0;
/* petin (ve elindeki oyuncağın, mamanın) kapladığı kutu, ekran noktasıyla */
const kutu=()=>{const s=S(),kl=p.mod==='koltuk',ej=TR==='ejder',q=[];if(kl)q.push([p.x-105*s,p.y-258*s,p.x+105*s,p.y+AYAK]);else{const g=(ej?128:96)*s,ust=(ej?128:118)*s;q.push([p.x-g,p.y-ust-(bal?34*s:0),p.x+g,p.y+(p.hava||bas?44*s:AYAK)])}
 if(oy){const r=(oy.f.r+10)*s;q.push([oy.x-r,oy.y-r,oy.x+r,oy.y+r])}if(mama)q.push([mama.x-46*s,mama.y-52*s,mama.x+46*s,mama.y+14*s]);return[Math.min(...q.map(a=>a[0])),Math.min(...q.map(a=>a[1])),Math.max(...q.map(a=>a[2])),Math.max(...q.map(a=>a[3]))]};
function pencereYeri(){if(!DUNYA)return;const k=K(),W2=Math.floor(W*k),H2=Math.floor(DUNYA.h*k),b=kutu();
 /* genişlik kademeli değişir ki pencere sürekli yeniden boyutlanmasın */
 const ad=64,w=Math.min(W2,Math.ceil((b[2]-b[0])*k/ad)*ad),h=Math.min(H2,Math.ceil((b[3]-b[1])*k/ad)*ad),x=Math.max(0,Math.min(W2-w,Math.round((b[0]+b[2])/2*k-w/2))),y=Math.max(0,Math.min(H2-h,Math.round(b[3]*k-h))),a=x+','+y+','+w+','+h;
 if(a!==son){son=a;document.body.style.transform=`translate(${-x/k}px,${-y/k}px)`;__yolla('yer',[x,y,w,h])}}
const k0=kare;kare=function(){k0();pencereYeri()};
/* oyuncak ortada kalıp ekranı kapatmasın: oynanmazsa toplanır */
setInterval(()=>{if(!oy){oyT=0;return}if(oy.el)oyT=0;if(++oyT>40){oyT=0;oyKaldir();if(p.mod!=='koltuk'&&!p.hava)basla(SEN.gez)}},1000);
kopru.dinle('dunya',d=>{const o=DUNYA;if(dunyaKur(d)&&window.hazir){p.x=kis(p.x,50,W-50);if(!p.hava||p.y>ZEMIN){p.y=ZEMIN;p.yer=yer[0]}if(mama){mama.x=kis(mama.x,30,W-30);mama.y=Math.min(mama.y,ZEMIN)}if(oy){oy.x=kis(oy.x,20,W-20);oy.y=Math.min(oy.y,ZEMIN-oy.f.r*S())}if(o){basla(SEN.gez)}son=''}});
kopru.dinle('dokun',([X,Y,b])=>{if(!window.hazir)return;const z=performance.now();if(b&&!basili){bx=X;by=Y}window.fareGeldi([X,Y,b,1]);if(!b){if(basili&&Math.hypot(X-bx,Y-by)<14){if(z-tikT<420){tikT=0;__yolla('pano')}else tikT=z}fare={x:-999,y:-999};window.ustu=false}basili=b});
/* telefonda olmayan işler: pencere ve simge parkuru, resim, fare avı, öbür ekran */
for(const a of['parkur','pencere','fare','ciz','gec','tirman','gel'])if(SEN[a])SEN[a]=SEN.gez;
__yolla('hazir')}
