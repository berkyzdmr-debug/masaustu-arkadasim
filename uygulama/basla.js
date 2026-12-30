// Açılış: güncellenen sürüm iki kez açılamazsa bir önceki sürümü geri koyar.
const {app}=require('electron'),fs=require('fs'),path=require('path');
const iz=path.join(app.getPath('userData'),'deneme.json'),yedek=path.join(app.getPath('userData'),'yedek');
function geriAl(){try{if(!fs.existsSync(path.join(yedek,'main.js')))return false;for(const f of fs.readdirSync(yedek)){const h=f==='masa.exe'?path.join(process.resourcesPath,f):path.join(__dirname,f);fs.copyFileSync(path.join(yedek,f),h)}fs.rmSync(iz,{force:true});return true}catch{return false}}
let d=null;try{d=JSON.parse(fs.readFileSync(iz,'utf8'))}catch{}
if(d){d.kez=(d.kez||0)+1;try{fs.writeFileSync(iz,JSON.stringify(d))}catch{}if(d.kez>2&&geriAl()){app.relaunch();app.exit(0)}}
try{require('./main.js')}catch(e){if(d&&geriAl()){app.relaunch();app.exit(0)}else throw e}
