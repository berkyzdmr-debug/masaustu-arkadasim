const {contextBridge,ipcRenderer:r}=require('electron');
const dinle=['ayar','masa','hareket','dur','durum','komsu','geldin','onde','goster','fare','resim','olay','salR'],yolla=['tikla','petDurum','ayarla','hareket','cikis','gec','tani','guncelle','goster','tutus','masaIste','cizildi','yatak','yatakResim','yatTut','yatBirak'];
contextBridge.exposeInMainWorld('kopru',{dinle:(k,f)=>{if(dinle.includes(k))r.on(k,(_,v)=>f(v))},yolla:(k,v)=>{if(yolla.includes(k))r.send(k,v)}});
