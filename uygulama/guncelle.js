// Güncelleme: açık depodaki surum.json'a bakar, değişen dosyaları indirir, sha256 ile doğrular, yerine koyar.
const {app,net}=require('electron'),fs=require('fs'),path=require('path'),{createHash}=require('crypto');
const ANA='https://raw.githubusercontent.com/berkyzdmr-debug/masaustu-arkadasim/',API='https://api.github.com/repos/berkyzdmr-debug/masaustu-arkadasim/commits/main';
let DEPO=ANA+'main/';
/* dağıtım ağı "main" için 5 dakika eski dosya verebilir: son kaydın kimliğini sorup ona bakılır, olmazsa main kullanılır */
async function sonKayit(){if(!app.isPackaged&&process.env.PET_DEPO){DEPO=process.env.PET_DEPO;return}DEPO=ANA+'main/';const k=new AbortController(),z=setTimeout(()=>k.abort(),8000);try{const c=await net.fetch(API,{signal:k.signal,cache:'no-store',headers:{Accept:'application/vnd.github.sha'}});const s=(await c.text()).trim();if(c.ok&&/^[0-9a-f]{40}$/.test(s))DEPO=ANA+s+'/'}catch{}finally{clearTimeout(z)}}
const oz=b=>createHash('sha256').update(b).digest('hex'),say=s=>String(s).split('.').map(Number),yeniMi=(a,b)=>{const x=say(a),y=say(b);for(let i=0;i<3;i++)if((x[i]||0)!==(y[i]||0))return(x[i]||0)>(y[i]||0);return false};
const kok=()=>app.getPath('userData'),yer=f=>f==='masa.exe'?path.join(process.resourcesPath,f):path.join(__dirname,f);
async function al(ad,en){const k=new AbortController(),z=setTimeout(()=>k.abort(),60000);try{const c=await net.fetch(DEPO+ad+'?z='+Date.now(),{signal:k.signal,cache:'no-store'});if(!c.ok)throw new Error(c.status===404?'yok':'sunucu '+c.status);const b=Buffer.from(await c.arrayBuffer());if(b.length>en)throw new Error('dosya çok büyük');return b}finally{clearTimeout(z)}}
async function denetle(){await sonKayit();const s=JSON.parse((await al('surum.json',2e5)).toString('utf8'));if(!/^\d+\.\d+\.\d+$/.test(s.surum)||typeof s.dosyalar!=='object')throw new Error('sürüm bilgisi bozuk');return{...s,var:yeniMi(s.surum,app.getVersion()),kur:s.altyapi!==process.versions.electron&&!!app.isPackaged}}
async function uygula(s,oncesi){const y=path.join(kok(),'yeni'),e=path.join(kok(),'yedek');fs.rmSync(y,{recursive:true,force:true});fs.mkdirSync(y,{recursive:true});const l=[];
 for(const[f,h]of Object.entries(s.dosyalar)){if(!/^[a-z0-9_]+\.(js|json|html|png|ico|exe)$/i.test(f)||(f.endsWith('.exe')&&f!=='masa.exe'))throw new Error('beklenmeyen dosya: '+f);let v=null;try{v=oz(fs.readFileSync(yer(f)))}catch{}if(v===h)continue;const b=await al('uygulama/'+f,2e7);if(oz(b)!==h)throw new Error(f+' bozuk indi');fs.writeFileSync(path.join(y,f),b);l.push(f)}
 if(!l.length)return 0;fs.rmSync(e,{recursive:true,force:true});fs.mkdirSync(e,{recursive:true});for(const f of fs.readdirSync(__dirname))if(fs.statSync(path.join(__dirname,f)).isFile())fs.copyFileSync(path.join(__dirname,f),path.join(e,f));if(fs.existsSync(yer('masa.exe')))fs.copyFileSync(yer('masa.exe'),path.join(e,'masa.exe'));
 await oncesi();fs.writeFileSync(path.join(kok(),'deneme.json'),JSON.stringify({surum:s.surum,kez:0}));
 try{for(const f of l){let n=0;for(;;)try{fs.copyFileSync(path.join(y,f),yer(f));break}catch(x){if(++n>12)throw x;await new Promise(r=>setTimeout(r,250))}}}catch(x){for(const f of fs.readdirSync(e))try{fs.copyFileSync(path.join(e,f),yer(f))}catch{}fs.rmSync(path.join(kok(),'deneme.json'),{force:true});throw new Error('dosyalar yerine konamadı, eski sürüm duruyor ('+(x.code||x.message)+')')}
 fs.rmSync(y,{recursive:true,force:true});return l.length}
const tamam=()=>fs.rmSync(path.join(kok(),'deneme.json'),{force:true});
module.exports={denetle,uygula,tamam};
