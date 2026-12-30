/* ================= YATAKLAR ================= her petin kendi yatağı; arka parça petin arkasında, ön parça önünde durur */
let YATVAR=true,YAT={burada:true,x:.86,yon:0},yt=null;const YH={keci:12,kedi:13,tilki:9,panda:18,ejder:15},YA=document.getElementById('yb'),YO=document.getElementById('yo');
const yatX=()=>kis(YAT.x*W,80*S(),W-80*S());
function yatCiz(){if(!UC)return;const an=TR+S().toFixed(3);if(YATVAR&&(!yt||yt.an!==an)){const px=Math.round(190*S()),r=U3.yatak(TR,Math.round(px*1.5)),el=yt&&yt.el;yt={an,px,el,gor:null,tx:''};for(const[c,k]of[[YA,r.arka],[YO,r.on]]){c.width=c.height=k.width;c.style.width=c.style.height=px+'px';c.getContext('2d').drawImage(k,0,0)}yatResim(r,px)}
 if(!yt)return;const g=YATVAR&&YAT.burada&&!yt.tasi;if(g!==yt.gor){yt.gor=g;YA.style.opacity=YO.style.opacity=g?1:0}const tx=`translate(${(yatX()-yt.px/2).toFixed(1)}px,${(ZEMIN-yt.px*125/190).toFixed(1)}px)`;if(tx!==yt.tx){yt.tx=tx;YA.style.transform=YO.style.transform=tx}}
/* boş yatak başka ekrandayken ve taşınırken ayrı küçük pencerede durur: resmini oraya yolla */
function yatResim(r,px){const n=r.arka.width,c=document.createElement('canvas'),alt=Math.floor(n*125/190);c.width=n;c.height=alt;const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(r.arka,0,0);q.drawImage(r.on,0,0);const v=q.getImageData(0,0,n,alt).data;let a=n,b=0,t=alt;for(let j=0;j<alt;j++)for(let i=0;i<n;i++)if(v[(j*n+i)*4+3]>12){if(i<a)a=i;if(i>b)b=i;if(j<t)t=j}const o=document.createElement('canvas');o.width=b-a+1;o.height=alt-t;o.getContext('2d').drawImage(c,-a,-t);const k=px/n;yt.kut=[a*k-px/2,b*k-px/2,o.height*k];window.kopru?.yolla('yatakResim',{url:o.toDataURL(),w:Math.round(o.width*k),h:Math.round(o.height*k),sol:Math.round(a*k-px/2)})}
const yatOnde=()=>{const a=window.yfAlt??1;return a===1||a===0&&!!window.ONDE};
function yatTut(X){yt.el=1;yt.dx=yatX()-X;if(!(p.yer&&p.yer.yv)&&window.kopru){yt.no=(yt.no||0)+1;yt.tasi=1;window.kopru.yolla('yatTut',{dx:yt.dx})}}
function yatBirak(){yt.el=0;if(yt.tasi){window.kopru?.yolla('yatBirak');const n=yt.no;setTimeout(()=>{if(yt&&yt.no===n&&!yt.el)yt.tasi=0},700)}else yatKaydet()}
const yatUst=e=>!!yt&&!!yt.gor&&yatOnde()&&!!yt.kut&&e.clientX>yatX()+yt.kut[0]-4&&e.clientX<yatX()+yt.kut[1]+4&&e.clientY>ZEMIN-Math.max(26*S(),yt.kut[2])-3;
/* pet içinde yatarken yatağın alt kenarından tutulur */
const yatTutulur=e=>yatUst(e)&&!oyUst(e)&&(!ustunde(e)||!!(p.yer&&p.yer.yv)&&e.clientY>ZEMIN-17*S());
function yatTasi(X){const e=yatX();if(yt.tasi)return;if(window.kopru&&p.yer&&p.yer.yv&&(X>W+8&&KOMSU.sag||X<-8&&KOMSU.sol)){p.yer=yer[0];p.y=ZEMIN;yt.no=(yt.no||0)+1;yt.tasi=1;window.kopru.yolla('yatTut',{dx:yt.dx});basla(uyuS);return}YAT.x=(X+yt.dx)/W;const n=yatX();if(p.yer&&p.yer.yv){p.x+=n-e;p.yer.x+=n-e}}
function yatKaydet(){YAT.x=yatX()/W;YAT.burada=true;window.kopru?.yolla('yatak',{x:YAT.x})}
function*yatagaGir(){if(p.yer&&p.yer.yv)return true;yield*yere();
 /* yatak yolda taşınırsa yeni yerine yönelir */
 for(let i=0;i<9;i++){p.yatGit=1;p.mod='dur';for(let k=0;k<20&&yt&&yt.tasi;k+=DT){p.vx=0;p.bak=[fare.x,fare.y];p.yon=fare.x>p.x?1:-1;yield}p.bak=null;
  if(!YAT.burada){if(!YAT.yon)return false;yield*gecS(YAT.yon,1);yield*bekle(.3);continue}
  const s=S(),x=yatX();if(Math.abs(p.x-x)>70*s){let k=p.x<x?-1:1;if(x+k*100*s<50||x+k*100*s>W-50)k=-k;if(Math.abs(p.x-(x+k*100*s))>14*s){const g=git(x+k*100*s,64);while(!g.next().done){if(!yt||yt.tasi||!YAT.burada||Math.abs(yatX()-x)>12*s)break;yield}p.vx=0;continue}}
  const y=ZEMIN-YH[TR]*s;yield*zipla(yatX()+.1,y,{x:x-60*s,w:120*s,y,z:1,yv:1},{bek:.35,tep:24*s});if(Math.abs(p.x-yatX())<40*s&&YAT.burada&&!(yt&&yt.tasi))return true;p.yer=yer[0];p.y=ZEMIN}
 return false}
function*yataktanCik(){if(!p.yer||!p.yer.yv)return;const s=S(),x=yatX(),k=x<W/2?1:-1;p.mod='dur';yield*zipla(kis(x+k*R(100,130)*s,60,W-60),ZEMIN,yer[0],{bek:.3,tep:24*s})}
function*uyuS(sn){p.uykuda=1;yas(kendi());p.mod='esne';p.agz=.9;yield*bekle(1);p.agz=0;p.mod='dur';yield*bekle(.2);const ev=YATVAR&&UC?yield*yatagaGir():false;yas('bebek');yield*bekle(.4);
 if(p.yer?.z){yield*don(-p.yon);yield*bekle(.15);yield*don(-p.yon)}p.mod='otur';yield*bekle(.5);p.mod='uyu';p.goz='kapa';p.kulH=.3;yield*bekle(sn||(ev?R(24,45):R(6,9)));p.kulH=0;p.goz=null;yield*bekle(.4);yield*esneS();yas(kendi());if(ev)yield*yataktanCik()}
