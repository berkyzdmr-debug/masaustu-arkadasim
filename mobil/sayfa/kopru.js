/* telefon köprüsü: bilgisayardaki kopru.js'in karşılığı. Yalnız bu uygulamanın Java tarafıyla konuşur. */
{const D={};window.__gel=(k,v)=>{(D[k]||[]).forEach(f=>f(v))};window.__yolla=(k,v)=>window.Android&&Android.yolla(k,v===undefined?null:JSON.stringify(v));
window.kopru={dinle:(k,f)=>{(D[k]=D[k]||[]).push(f)},yolla:(k,v)=>{if(['petDurum','ayarla','hareket','cikis','baslat','guncelle'].includes(k))__yolla(k,v)}}}
/* petin dünyası bütün ekran, ama görünen pencere yalnız petin çevresi: sayfa ekran boyunu Java'dan öğrenir */
window.DUNYA=null;const AYAK=16;/* zeminin altında patiler için pay */if(!document.getElementById('ad')){let w=390,h=780;const dpr=window.devicePixelRatio;Object.defineProperty(window,'innerWidth',{configurable:true,get:()=>w});Object.defineProperty(window,'innerHeight',{configurable:true,get:()=>h});Object.defineProperty(window,'devicePixelRatio',{configurable:true,get:()=>Math.min(dpr,1.9)});
addEventListener('resize',e=>{if(e.isTrusted)e.stopImmediatePropagation()},true);
window.dunyaKur=d=>{const ilk=!DUNYA;if(DUNYA&&d.w===DUNYA.w&&d.h===DUNYA.h)return false;DUNYA=d;w=d.w;h=d.h-AYAK;const s=document.body.style;s.width=w+'px';s.height=d.h+'px';s.transformOrigin='0 0';dispatchEvent(new Event('resize'));return ilk||true}}
