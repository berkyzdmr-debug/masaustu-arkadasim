// Masaüstü Arkadaşım: ekranda yalnızca pet gezer, bütün kontroller saatin yanındaki simgenin panosundadır.
const {app,BrowserWindow,Tray,Menu,nativeImage,ipcMain,screen,powerMonitor}=require('electron');
const path=require('path'),fs=require('fs'),{spawn}=require('child_process'),G=require('./guncelle.js');
if(!app.requestSingleInstanceLock()){app.quit();return}
app.commandLine.appendSwitch('force_high_performance_gpu');app.setAppUserModelId('masaustu.arkadasim');
const DOS=()=>path.join(app.getPath('userData'),'ayar.json');
const VARS={tur:'keci',ilerleme:{},boy:1,hareket:'normal',resim:true,pencere:true,hafif:false,tamGizle:true,ekranGez:true,onde:false,oto:true,goster:true};
let ayar={...VARS},pet,pano,simge,okuyucu,tam=false,sonDurum=null,sonMasa=null,kapaniyor=false,yaz=0,panoKapandi=0;
function oku(){try{ayar={...VARS,...JSON.parse(fs.readFileSync(DOS(),'utf8'))}}catch{}}
function kaydet(){clearTimeout(yaz);yaz=setTimeout(simdiYaz,400)}
function simdiYaz(){clearTimeout(yaz);try{fs.writeFileSync(DOS()+'.yeni',JSON.stringify(ayar));fs.renameSync(DOS()+'.yeni',DOS())}catch{}}
const gonder=(w,k,v)=>{if(w&&!w.isDestroyed())w.webContents.send(k,v)};
const DENE=!app.isPackaged,ekranlar=()=>DENE&&process.env.PET_EKRAN?JSON.parse(process.env.PET_EKRAN):screen.getAllDisplays();
let ekranNo=null;const ekran=()=>ekranlar().find(d=>d.id===ekranNo)||ekranlar().find(d=>d.id===screen.getPrimaryDisplay().id)||ekranlar()[0];
const alan=(d=ekran())=>{const b={...d.workArea};if(b.height>=d.bounds.height)b.height-=2;return b};
/* yandaki ekran: önce gerçekten o yanda olan, yoksa (alt alta dizilmişse) herhangi biri */
function komsu(yon){const e=ekran(),l=ekranlar().filter(d=>d.id!==e.id);if(!l.length)return null;const o=d=>d.bounds.x+d.bounds.width/2,m=o(e),yan=l.filter(d=>yon>0?o(d)>m+50:o(d)<m-50).sort((a,b)=>Math.abs(o(a)-m)-Math.abs(o(b)-m));if(yan.length)return yan[0];return l.find(d=>Math.abs(o(d)-m)<=50)||null}
const komsular=()=>ayar.ekranGez?{sol:!!komsu(-1),sag:!!komsu(1)}:{sol:false,sag:false};
/* pencere taşınıp boyu değişirken beyaz parlamasın: görünmezken taşınır, sayfa yeni boyda çizince görünür */
let sakliT=0;function goster2(){clearTimeout(sakliT);sakliT=0;if(pet&&!pet.isDestroyed()&&pet.getOpacity()<1)pet.setOpacity(1)}
function ekranaGec(d,ek){ekranNo=d.id;const a=alan();pet.setOpacity(0);clearTimeout(sakliT);sakliT=setTimeout(goster2,400);pet.setBounds(a);sigdir();const c=screen.getCursorScreenPoint();gonder(pet,'geldin',{...ek,W:a.width,H:a.height,komsu:komsular(),fx:c.x-a.x,fy:c.y-a.y});if(sonMasa){tamBak();masaGonder(sonMasa)}}
const tamEkran=m=>{if(!m.tam)return false;if(!m.tr)return true;const u=process.platform==='win32'?screen.screenToDipPoint({x:m.tr[0]+20,y:m.tr[1]+20}):{x:m.tr[0]+20,y:m.tr[1]+20},b=ekran().bounds;return u.x>=b.x&&u.x<b.x+b.width&&u.y>=b.y&&u.y<b.y+b.height};
function tamBak(){const y=tamEkran(sonMasa||{});if(y!==tam){tam=y;gorunur()}}
const kilit={webPreferences:{preload:path.join(__dirname,'kopru.js'),contextIsolation:true,sandbox:true,nodeIntegration:false,backgroundThrottling:false}};
function petAc(){pet=new BrowserWindow({...alan(),transparent:true,frame:false,resizable:false,movable:false,minimizable:false,maximizable:false,fullscreenable:false,focusable:false,skipTaskbar:true,hasShadow:false,show:false,alwaysOnTop:true,title:'Masaüstü Arkadaşım',...kilit});
 pet.setAlwaysOnTop(true,'floating');pet.setIgnoreMouseEvents(true,{forward:true});pet.loadFile(path.join(__dirname,'pet.html'));
 pet.webContents.on('did-finish-load',()=>{gonder(pet,'ayar',ayar);gonder(pet,'komsu',komsular());if(sonMasa)masaGonder(sonMasa);gorunur()});
 pet.webContents.on('render-process-gone',()=>{if(!kapaniyor)setTimeout(()=>{if(!pet.isDestroyed())pet.destroy();petAc()},1500)})}
/* pencere bütün çalışma alanını kaplıyor mu; kaplamıyorsa yeniden yerleştir */
let olcu='';function sigdir(){if(!pet||pet.isDestroyed())return;const a=alan();let b=pet.getBounds();if(b.x!==a.x||b.y!==a.y||b.width!==a.width||b.height!==a.height){pet.setResizable(true);pet.setBounds(a);pet.setResizable(false);b=pet.getBounds()}olcu=`alan ${b.width}x${b.height}/${a.width}x${a.height} @${ekran().scaleFactor}`}
function gorunur(){if(!pet||pet.isDestroyed())return;const g=ayar.goster&&!(tam&&ayar.tamGizle);if(g&&!pet.isVisible()){pet.showInactive();sirala(1);sigdir();setTimeout(sigdir,1200)}if(!g&&pet.isVisible())pet.hide();gonder(pet,'dur',!g);if(!g){tikV=false;pet.setIgnoreMouseEvents(true)}else if(!tikV)pet.setIgnoreMouseEvents(true,gecir());panoGonder()}
function panoAc(){pano=new BrowserWindow({width:372,height:640,frame:false,resizable:false,movable:false,minimizable:false,maximizable:false,fullscreenable:false,skipTaskbar:true,show:false,alwaysOnTop:true,backgroundColor:'#132a31',title:'Arkadaşımın panosu',...kilit});
 pano.loadFile(path.join(__dirname,'pano.html'));pano.on('blur',()=>{if(process.env.PANO_KAL)return;pano.hide();panoKapandi=Date.now()});pano.on('close',e=>{if(!kapaniyor){e.preventDefault();pano.hide()}});pano.webContents.on('did-finish-load',panoGonder)}
function panoGoster(){if(!pano||pano.isDestroyed())return;if(pano.isVisible()){pano.hide();return}if(Date.now()-panoKapandi<250)return;const b=simge?simge.getBounds():{x:0,y:0,width:0},d=screen.getPrimaryDisplay(),a=d.workArea,w=372,h=Math.min(640,a.height-16);let x=b.width?Math.round(b.x+b.width/2-w/2):a.x+a.width-w-10;x=Math.max(a.x+8,Math.min(a.x+a.width-w-8,x));const y=b.y&&b.y<a.y+a.height/2&&b.y<a.y?a.y+8:a.y+a.height-h-8;pano.setBounds({x,y,width:w,height:h});panoGonder();pano.show();pano.focus()}
function panoGonder(){gonder(pano,'durum',{ayar,durum:sonDurum,oku:Object.entries(okuDur).map(e=>e.join(' ')).join(', '),fps:fpsTani,olcu,ekranSay:ekranlar().length,tam,surum:app.getVersion(),gun,yeniSurum:gunBil&&gunBil.surum})}
function otoAyar(){if(process.platform!=='win32'||!app.isPackaged)return;app.setLoginItemSettings({openAtLogin:!!ayar.oto,name:'MasaustuArkadasim',path:process.execPath,args:['--acilis']})}
/* masaüstü okuyucusu: pencere ve simge yerleri (yalnızca okur) */
let simgeci=null,fareci=null,fareVar=false;const gecir=()=>fareVar?undefined:{forward:true};
function fareGeldi(f){if(!pet||pet.isDestroyed()||!pet.isVisible())return;const a=alan(),u=process.platform==='win32'?screen.screenToDipPoint({x:f[0],y:f[1]}):{x:f[0],y:f[1]};gonder(pet,'fare',[u.x-a.x,u.y-a.y,f[2],f[3]])}
const birles={p:[],i:[]};
function okuyucuAc(){if(process.platform!=='win32')return;const y=path.join(process.resourcesPath,'masa.exe');if(!fs.existsSync(y)){okuHata('p','masa.exe yok');return}if(!okuyucu)okuyucu=surec(y,'p',()=>okuyucu=null);if(!simgeci)simgeci=surec(y,'i',()=>simgeci=null);if(!fareci)fareci=surec(y,'f',()=>{fareci=null;fareVar=false;gonder(pet,'fare',null);if(pet&&!pet.isDestroyed()&&!tikV)pet.setIgnoreMouseEvents(true,{forward:true})})}
/* "p" pencereleri, "i" simgeleri okur; biri düşerse öbürü sürer */
function surec(y,k,bitti){let art='',s;const son=n=>{if(!s||s.bitti)return;s.bitti=1;bitti();if(!kapaniyor){okuHata(k,n);setTimeout(okuyucuAc,8000)}};try{s=spawn(y,[String(process.pid),k],{windowsHide:true,stdio:['pipe','pipe','ignore']})}catch(e){okuHata(k,e.code||'acilmadi');return null}s.stdin.on('error',()=>{});s.on('error',e=>son(e.code||'hata'));s.on('exit',(n,g)=>son(n===null?String(g):'0x'+(n>>>0).toString(16)));
 s.stdout.on('data',d=>{art+=d;let i;while((i=art.indexOf('\n'))>=0){const q=art.slice(0,i);art=art.slice(i+1);let o;try{o=JSON.parse(q)}catch{continue}delete okuDur[k];if(o.f){if(!fareVar){fareVar=true;if(!tikV&&pet&&!pet.isDestroyed())pet.setIgnoreMouseEvents(true)}fareGeldi(o.f);continue}Object.assign(birles,o);masaGeldi({...birles})}if(art.length>2e5)art=''});return s}
/* arkadaş masaüstünde yaşar: masaüstü öndeyken görünür, uygulama öne gelince arkasında kalır */
let tutus=false,tikV=false,masaOnde=true,sira=null,sonTik=0;function sirala(z){if(!pet||pet.isDestroyed()||!pet.isVisible())return;const ust=tutus||ayar.onde||masaOnde||(!okuyucu&&!DENE);if(!z&&ust===sira)return;sira=ust;pet.setAlwaysOnTop(ust,'floating');gonder(pet,'onde',ust);if(!ust&&okuyucu){const h=pet.getNativeWindowHandle(),v=h.length>=8?h.readBigUInt64LE(0):BigInt(h.readUInt32LE(0));try{okuyucu.stdin.write('alt '+v+'\n')}catch{}}}
let gun={durum:'bos'},gunBil=null;
async function gunBas(){if(gun.durum==='bak'||gun.durum==='iniyor')return;const s=(d,m)=>{gun={durum:d,mesaj:m};panoGonder()};try{if(gun.durum==='var'&&gunBil){s('iniyor','İndiriliyor…');await G.uygula(gunBil,async()=>{kapaniyor=true;simdiYaz();try{okuyucu&&okuyucu.kill();simgeci&&simgeci.kill();fareci&&fareci.kill()}catch{}await new Promise(r=>setTimeout(r,500))});s('iniyor','Kuruldu, yeniden açılıyor…');setTimeout(()=>{if(DENE&&process.env.PET_DENE)return;app.relaunch({args:process.argv.slice(1).filter(a=>a!=='--acilis').concat('--guncellendi')});app.exit(0)},600);return}
 s('bak','Bakılıyor…');gunBil=await G.denetle();if(!gunBil.var)s('yok','En yeni sürümü kullanıyorsun.');else if(gunBil.kur)s('kur','Bu sürüm için kurulum dosyasını yeniden çalıştırman gerekiyor.');else s('var',(gunBil.yenilik||[]).join(' • '))}catch(e){const x=String(e&&e.message||e);kapaniyor=false;if(!okuyucu)okuyucuAc();s('hata',/net::|abort|fetch/i.test(x)?'İnternete ulaşılamadı. Bağlantını kontrol et.':x==='yok'?'Güncelleme deposu bulunamadı.':'Olmadı: '+x)}}
const okuDur={};let fpsTani=null;const okuHata=(k,s)=>{okuDur[k]=s;panoGonder()};
function masaGeldi(m){if(!m.p)return;sonMasa=m;tamBak();if(m.on===0||m.on===1)masaOnde=m.on===1;sirala();masaGonder(m)}
function masaGonder(m){const a=alan(),k=ekran().scaleFactor||1,cv=(x,y)=>process.platform==='win32'?screen.screenToDipPoint({x,y}):{x:x/k,y:y/k};
 const p=(m.p||[]).map(([id,l,t,r,b,z])=>{const u=cv(l,t),v=cv(r,b);return{id,x:u.x-a.x,y:u.y-a.y,x2:v.x-a.x,y2:v.y-a.y,z}}),i=(m.i||[]).map(([x,y,g,w])=>{const u=cv(x,y),v=w?cv(x+w,y):null;return{x:u.x-a.x,y:u.y-a.y,w:v?v.x-u.x:0,g}});gonder(pet,'masa',{on:ayar.onde||masaOnde?1:0,p,i,hata:m.h||'',yontem:m.y||''})}
function simgeAc(){simge=new Tray(nativeImage.createFromPath(path.join(__dirname,process.platform==='win32'?'simge.ico':'simge.png')));simge.setToolTip('Masaüstü Arkadaşım');simge.on('click',panoGoster);simge.on('double-click',()=>{});menuKur()}
function menuKur(){if(!simge)return;simge.setContextMenu(Menu.buildFromTemplate([{label:'Panoyu aç',click:panoGoster},{label:ayar.goster?'Arkadaşımı gizle':'Arkadaşımı göster',click:()=>ayarla({goster:!ayar.goster})},{type:'separator'},{label:'Çıkış',click:cik}]))}
function ayarla(y){for(const k in y)if(k in VARS)ayar[k]=y[k];kaydet();gonder(pet,'ayar',ayar);gonder(pet,'komsu',komsular());if('oto'in y)otoAyar();gorunur();sirala(1);if(sonMasa)masaGonder(sonMasa);menuKur();panoGonder()}
function cik(){kapaniyor=true;simdiYaz();try{okuyucu&&okuyucu.kill();simgeci&&simgeci.kill();fareci&&fareci.kill()}catch{}app.quit()}
const kim=(e,w)=>w&&!w.isDestroyed()&&e.sender===w.webContents;
ipcMain.on('tikla',(e,v)=>{if(kim(e,pet)){if(tikV===!!v)return;tikV=!!v;pet.setIgnoreMouseEvents(!v,v?undefined:gecir())}});ipcMain.on('cizildi',e=>{if(kim(e,pet))goster2()});ipcMain.on('masaIste',e=>{if(kim(e,pet)&&sonMasa)masaGonder(sonMasa)});ipcMain.on('tutus',(e,v)=>{if(kim(e,pet)){tutus=!!v;sirala()}});
ipcMain.on('petDurum',(e,d)=>{if(!kim(e,pet))return;sonDurum=d;if(!G.oldu){G.oldu=1;try{G.tamam()}catch{}}if(d.ilerleme){ayar.ilerleme=d.ilerleme;kaydet()}if(pano&&!pano.isDestroyed()&&pano.isVisible())panoGonder()});
ipcMain.on('ayarla',(e,y)=>{if(kim(e,pano)&&y&&typeof y==='object')ayarla(y)});
ipcMain.on('hareket',(e,k)=>{if(!kim(e,pano))return;if(!ayar.goster)ayarla({goster:true});k=String(k);if(k==='gel'){const c=screen.getCursorScreenPoint(),h=ekranlar().find(d=>c.x>=d.bounds.x&&c.x<d.bounds.x+d.bounds.width&&c.y>=d.bounds.y&&c.y<d.bounds.y+d.bounds.height);if(h&&h.id!==ekran().id){hedef=h.id;return gonder(pet,'hareket','gecgel:'+(h.bounds.x+h.bounds.width/2<ekran().bounds.x+ekran().bounds.width/2?-1:1))}}gonder(pet,'hareket',k)});
let hedef=null;ipcMain.on('gec',(e,v)=>{if(!kim(e,pet)||!v)return;const yon=v.yon<0?-1:1,d=ekranlar().find(q=>q.id===hedef&&q.id!==ekran().id)||komsu(yon);hedef=null;if(!d){gonder(pet,'geldin',{iptal:1,yon});return}const eskiY=alan().y;ekranaGec(d,{yon,tut:!!v.tut,uc:!!v.uc,dy:eskiY-alan(d).y})});
ipcMain.on('tani',(e,v)=>{if(kim(e,pet)){fpsTani=v;if(pano&&!pano.isDestroyed()&&pano.isVisible())panoGonder()}});ipcMain.on('goster',e=>{if(!kim(e,pano))return;if(!ayar.goster)ayarla({goster:true});gonder(pet,'dur',false);gonder(pet,'onde',true);pet.setAlwaysOnTop(true,'floating');sira=null;gonder(pet,'goster',1);setTimeout(()=>sirala(1),8200)});ipcMain.on('guncelle',e=>{if(kim(e,pano))gunBas()});ipcMain.on('cikis',e=>{if(kim(e,pano))cik()});
app.on('second-instance',panoGoster);app.on('window-all-closed',()=>{});app.on('before-quit',()=>{kapaniyor=true;simdiYaz();try{okuyucu&&okuyucu.kill();simgeci&&simgeci.kill();fareci&&fareci.kill()}catch{}});
app.on('web-contents-created',(_,c)=>{c.setWindowOpenHandler(()=>({action:'deny'}));c.on('will-navigate',e=>e.preventDefault())});
app.whenReady().then(()=>{const ilk=!fs.existsSync(DOS());oku();petAc();panoAc();simgeAc();okuyucuAc();if(ilk||ayar.oto)otoAyar();
 const yer=()=>{if(pet&&!pet.isDestroyed()){pet.setBounds(alan());gonder(pet,'komsu',komsular());if(sonMasa)masaGonder(sonMasa)}};screen.on('display-metrics-changed',yer);screen.on('display-added',yer);screen.on('display-removed',yer);
 powerMonitor.on('lock-screen',()=>gonder(pet,'dur',true));powerMonitor.on('unlock-screen',gorunur);powerMonitor.on('resume',gorunur);
 if((ilk&&!process.argv.includes('--acilis'))||process.argv.includes('--guncellendi'))pano.webContents.once('did-finish-load',()=>setTimeout(()=>{if(!pano.isVisible())panoGoster()},900));kaydet();if(DENE&&process.env.PET_DENE)require(process.env.PET_DENE)({app,get pet(){return pet},get pano(){return pano},masaGeldi,panoGoster,ayarla,ayar:()=>ayar,cik})});
