// Linux'ta masaüstünü yalnızca OKUR (masa.exe'nin karşılığı): "p" pencerelerin yerini, "f" fareyi yazar. X11 sunucusuyla doğrudan konuşur, ek program istemez.
// Tek istisna: "alt/ust <pencere>" emriyle KENDİ pet penceremizi uygulamaların arkasına ya da önüne alır.
const net=require('net'),fs=require('fs'),os=require('os'),path=require('path');
const benim=+process.argv[2]||0,kip=process.argv[3]||'p',tek=process.argv[4]==='tek';
const [,,ekr]=(process.env.DISPLAY||'').match(/^(.*):(\d+)/)||[];
if(ekr===undefined)process.exit(3);
/* oturum anahtarı */
function anahtar(){try{const b=fs.readFileSync(process.env.XAUTHORITY||path.join(os.homedir(),'.Xauthority'));let i=0,yedek=null;const al=()=>{const n=b.readUInt16BE(i),v=b.subarray(i+2,i+2+n);i+=2+n;return v};while(i+2<b.length){i+=2;al();const no=al().toString(),ad=al().toString(),v=Buffer.from(al());if(ad!=='MIT-MAGIC-COOKIE-1')continue;if(no===ekr)return v;if(!no)yedek=v}return yedek}catch{return null}}
const dolgu=n=>(4-n%4)%4;
let s,gelen=Buffer.alloc(0),sira=0,kok=0,bekle=new Map(),hazir;
function baglan(adres){return new Promise((tamam,olmadi)=>{const c=net.connect(adres);c.once('error',olmadi);c.once('connect',()=>{const k=anahtar(),ad=Buffer.from(k?'MIT-MAGIC-COOKIE-1':''),v=k||Buffer.alloc(0),b=Buffer.alloc(12+ad.length+dolgu(ad.length)+v.length+dolgu(v.length));b[0]=0x6c;b.writeUInt16LE(11,2);b.writeUInt16LE(ad.length,6);b.writeUInt16LE(v.length,8);ad.copy(b,12);v.copy(b,12+ad.length+dolgu(ad.length));s=c;hazir=tamam;c.on('data',veri);c.on('close',()=>process.exit(0));c.on('error',()=>process.exit(2));c.write(b)})})}
function veri(d){gelen=gelen.length?Buffer.concat([gelen,d]):d;if(!kok){if(gelen.length<8)return;const n=8+gelen.readUInt16LE(6)*4;if(gelen.length<n)return;if(gelen[0]!==1)process.exit(4);const sat=gelen.readUInt16LE(24),bic=gelen[29];kok=gelen.readUInt32LE(40+sat+dolgu(sat)+bic*8);gelen=gelen.subarray(n);hazir()}
 for(;;){if(gelen.length<32)return;const t=gelen[0],n=t===1||(t&127)===35?32+gelen.readUInt32LE(4)*4:32;if(gelen.length<n)return;const b=gelen.subarray(0,n);gelen=gelen.subarray(n);if(t<2){const q=b.readUInt16LE(2),f=bekle.get(q);if(f){bekle.delete(q);f(t?Buffer.from(b):null)}}}}
function iste(kod,veri1,boy,yaz){const b=Buffer.alloc(4+boy);b[0]=kod;b[1]=veri1;b.writeUInt16LE(b.length/4,2);yaz(b);sira=(sira+1)&65535;s.write(b);return sira}
const sor=(...a)=>new Promise(r=>bekle.set(iste(...a),r));
const pencereyle=(kod,w)=>sor(kod,0,4,b=>b.writeUInt32LE(w,4));
const adlar=new Map();
async function atom(ad){if(!adlar.has(ad)){const a=Buffer.from(ad);adlar.set(ad,sor(16,0,4+a.length+dolgu(a.length),b=>{b.writeUInt16LE(a.length,4);a.copy(b,8)}).then(c=>c?c.readUInt32LE(8):0))}return adlar.get(ad)}
async function oz(w,ad){const a=await atom(ad),c=await sor(20,0,20,b=>{b.writeUInt32LE(w,4);b.writeUInt32LE(a,8);b.writeUInt32LE(4096,20)});if(!c||c[1]!==32)return[];const n=c.readUInt32LE(16),l=[];for(let i=0;i<n;i++)l.push(c.readUInt32LE(32+i*4));return l}
/* köke göre yeri; GTK gölgesi düşülür, çerçeve eklenir */
async function kutu(w){const[g,y,gtk,cer]=await Promise.all([pencereyle(14,w),sor(40,0,12,b=>{b.writeUInt32LE(w,4);b.writeUInt32LE(kok,8)}),oz(w,'_GTK_FRAME_EXTENTS'),oz(w,'_NET_FRAME_EXTENTS')]);if(!g||!y)return null;let l=y.readInt16LE(12),t=y.readInt16LE(14),r=l+g.readUInt16LE(16),a=t+g.readUInt16LE(18);if(gtk.length===4){l+=gtk[0];r-=gtk[1];t+=gtk[2];a-=gtk[3]}else if(cer.length===4){l-=cer[0];r+=cer[1];t-=cer[2];a+=cer[3]}return[l,t,r,a]}
const pid=async w=>(await oz(w,'_NET_WM_PID'))[0]||0;
async function turu(w){const t=await oz(w,'_NET_WM_WINDOW_TYPE');if(t.includes(await atom('_NET_WM_WINDOW_TYPE_DESKTOP')))return'masa';for(const a of['DOCK','MENU','POPUP_MENU','DROPDOWN_MENU','TOOLTIP','NOTIFICATION'])if(t.includes(await atom('_NET_WM_WINDOW_TYPE_'+a)))return'ust';return''}
async function pencereler(){const[l,on,mas]=await Promise.all([oz(kok,'_NET_CLIENT_LIST_STACKING'),oz(kok,'_NET_ACTIVE_WINDOW'),oz(kok,'_NET_CURRENT_DESKTOP')]),A=l.includes(on[0])?on[0]:0/* kapanmış pencere bir süre 'önde' görünebilir */,gizli=await atom('_NET_WM_STATE_HIDDEN'),tamA=await atom('_NET_WM_STATE_FULLSCREEN'),by=await atom('_NET_WM_STATE_MAXIMIZED_VERT'),bd=await atom('_NET_WM_STATE_MAXIMIZED_HORZ');let tam=0,tr=[0,0],onde=A?0:1;
 const p=(await Promise.all(l.reverse().slice(0,60).map(async w=>{const[q,t,d,m,k]=await Promise.all([pid(w),turu(w),oz(w,'_NET_WM_STATE'),oz(w,'_NET_WM_DESKTOP'),kutu(w)]);if(w===A)onde=q===benim?2:t==='masa'?1:t==='ust'?2:0;if(q===benim||t||!k||d.includes(gizli)||(m.length&&m[0]!==0xffffffff&&mas.length&&m[0]!==mas[0]))return null;if(w===A&&d.includes(tamA)){tam=1;tr=[k[0],k[1]]}if(k[2]-k[0]<60||k[3]-k[1]<40)return null;return[w,...k,d.includes(by)&&d.includes(bd)?1:0]}))).filter(Boolean);return{p,tam,on:onde,tr}}
/* farenin altındaki: 1 masaüstü ya da pet, 0 sıradan uygulama, 2 menü, panel */
let altW=-1,altV=1,altZ=0;
async function altta(w){if(!w)return 1;const o=await pencereyle(3,w);let ic=w;for(let i=0;i<4&&!(await oz(ic,'WM_STATE')).length;i++){const a=await pencereyle(15,ic);if(!a||!a.readUInt16LE(16)){ic=w;break}ic=a.readUInt32LE(32+(a.readUInt16LE(16)-1)*4)}if(await pid(ic)===benim||await pid(w)===benim)return 1;const t=await turu(ic);if(t==='masa')return 1;if(t==='ust'||(o&&o[27]&&ic===w))return 2;return 0}
async function fare(){const c=await pencereyle(38,kok);if(!c)return null;const w=c.readUInt32LE(12),z=Date.now();if(w!==altW||z-altZ>500){altV=await altta(w);altW=w;altZ=z}return{f:[c.readInt16LE(16),c.readInt16LE(18),c.readUInt16LE(24)&256?1:0,altV]}}
/* kendi penceremizi sırala: "alt" uygulamaların arkası ama masaüstünün önü, "ust" en ön. Pet penceresini pencere yöneticisi yönetmez, doğrudan sıralanır */
async function cocuklar(w){const c=await pencereyle(15,w),l=[];if(c)for(let i=0;i<c.readUInt16LE(16);i++)l.push(c.readUInt32LE(32+i*4));return l}
async function masaPen(){for(const w of await cocuklar(kok)){const o=await pencereyle(3,w);if(!o||o[26]!==2)continue;if(await turu(w)==='masa')return w;for(const c of(await cocuklar(w)).slice(-6))if(await turu(c)==='masa')return w}return 0}
async function diz(w,ust){if(await pid(w)!==benim)return;const m=ust?0:await masaPen();if(m)iste(12,0,16,b=>{b.writeUInt32LE(w,4);b.writeUInt16LE(96,8);b.writeUInt32LE(m,12);b.writeUInt32LE(0,16)});else iste(12,0,12,b=>{b.writeUInt32LE(w,4);b.writeUInt16LE(64,8);b.writeUInt32LE(ust?0:1,12)})}
(async()=>{try{await baglan('\0/tmp/.X11-unix/X'+ekr)}catch{await baglan('/tmp/.X11-unix/X'+ekr)}
 let art='';if(!tek){process.stdin.on('data',d=>{art+=d;let i;while((i=art.indexOf('\n'))>=0){const m=art.slice(0,i).match(/^(alt|ust) (\d+)$/);art=art.slice(i+1);if(m&&kip==='p')diz(Number(BigInt(m[2])&0xffffffffn),m[1]==='ust')}});process.stdin.on('end',()=>process.exit(0))}process.stdout.on('error',()=>process.exit(0));
 let son='';for(;;){const o=kip==='f'?await fare():await pencereler(),y=o&&JSON.stringify(o);if(y&&y!==son){son=y;process.stdout.write(y+'\n')}if(tek)process.exit(0);await new Promise(r=>setTimeout(r,kip==='f'?16:250))}})().catch(()=>process.exit(1));
