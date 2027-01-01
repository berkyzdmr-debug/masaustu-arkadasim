# GÜVENLİK KİLİDİ. Ekranı okuyabilecek ya da dışarıya veri gönderebilecek bir şey eklenirse derlemeyi durdurur.
# python3 guvenlik.py             kaynak kodu ve manifesti denetler
# python3 guvenlik.py --apk <yol> çıkan APK'nın içini denetler (izinler, sınıflar)
import sys,os,re,glob,subprocess,zipfile
B=os.path.dirname(os.path.abspath(__file__));H=[]
IZIN={'SYSTEM_ALERT_WINDOW','FOREGROUND_SERVICE','FOREGROUND_SERVICE_SPECIAL_USE','POST_NOTIFICATIONS','INTERNET','REQUEST_INSTALL_PACKAGES'}
ADRES='https://raw.githubusercontent.com/berkyzdmr-debug/masaustu-arkadasim/main/'
YASAK=['AccessibilityService','BIND_ACCESSIBILITY_SERVICE','MediaProjection','createScreenCaptureIntent','VirtualDisplay','ImageReader','PixelCopy','NotificationListenerService','UsageStatsManager','InputMethodService','ClipboardManager','FLAG_WATCH_OUTSIDE_TOUCH','MediaRecorder','AudioRecord','CameraManager','DexClassLoader','PathClassLoader','java/net/Socket','java.net.Socket','DatagramSocket','SSLSocket','DownloadManager','setDoOutput','getOutputStream','DeviceAdminReceiver','takeScreenshot','QUERY_ALL_PACKAGES','getRunningTasks','Runtime.getRuntime','ProcessBuilder']
def izinler(l,nerede):
    f=set(l)-{'android.permission.'+i for i in IZIN}
    if f:H.append(f'{nerede}: izin verilmeyen izin {sorted(f)}')
if len(sys.argv)>2 and sys.argv[1]=='--apk':
    apk=glob.glob(sys.argv[2]+'/**/*.apk',recursive=True);assert apk,'APK yok'
    aapt=sorted(glob.glob(os.environ['ANDROID_HOME']+'/build-tools/*/aapt2'))[-1]
    for a in apk:
        c=subprocess.run([aapt,'dump','permissions',a],capture_output=True,text=True,check=True).stdout;izinler(re.findall(r"uses-permission[^:]*: name='([^']+)'",c),os.path.basename(a))
        z=zipfile.ZipFile(a)
        for n in z.namelist():
            if n.endswith('.dex'):
                d=z.read(n)
                for y in YASAK:
                    if y.replace('.','/').encode() in d:H.append(f'{os.path.basename(a)}/{n}: yasak kod {y}')
                u={a.decode('ascii','ignore') for a in re.findall(rb'https?://[\x21-\x7e]+',d)}
                if any(not a.startswith(ADRES) for a in u):H.append(f'{os.path.basename(a)}/{n}: yabancı adres {sorted(u)[:5]}')
            if n.endswith('.so'):H.append(f'{os.path.basename(a)}: beklenmeyen yerel kod {n}')
else:
    M=B+'/app/src/main/';m=re.sub(r'<!--.*?-->','',open(M+'AndroidManifest.xml',encoding='utf-8').read(),flags=re.S)
    izinler(re.findall(r'uses-permission[^>]*android:name="([^"]+)"',m),'manifest')
    for f in [M+'AndroidManifest.xml',*glob.glob(M+'java/**/*',recursive=True)]:
        if os.path.isfile(f):
            t=open(f,encoding='utf-8').read()
            for y in YASAK:
                if y in t:H.append(f'{os.path.relpath(f,B)}: yasak kod {y}')
            if not f.endswith('Guncelle.java') and re.search(r'java\.net\.|javax\.net|URLConnection|https?://(?!schemas\.android\.com)',t):H.append(f'{os.path.relpath(f,B)}: ağ kodu yalnız Guncelle.java içinde olabilir')
    g=open(M+'java/com/ekranarkadasim/Guncelle.java',encoding='utf-8').read()
    if set(re.findall(r'https?://[^"]+',g))!={ADRES} or g.count('openConnection')!=1:H.append('Guncelle.java: güncelleme adresi değişmiş')
    x=re.sub(r'<!--.*?-->','',open(M+'res/xml/ag.xml',encoding='utf-8').read(),flags=re.S)
    if re.findall(r'<domain[^>-]*>([^<]+)<',x)!=['raw.githubusercontent.com'] or '<base-config cleartextTrafficPermitted="false"><trust-anchors/>' not in x:H.append('ag.xml: ağ sınırı gevşetilmiş')
    if re.findall(r'android:name="(\.\w+)"[^>]*exported="true"',m)!=['.Pano'] or 'getParcelableExtra' in open(M+'java/com/ekranarkadasim/Pano.java').read():H.append('manifest: dışarıya açık parça')
    if 'networkSecurityConfig="@xml/ag"' not in m:H.append('manifest: ağ sınırı bağlı değil')
    for f in glob.glob(B+'/sayfa/*.js'):
        t=open(f,encoding='utf-8').read()
        for y in('fetch(','XMLHttpRequest','WebSocket','sendBeacon','getDisplayMedia','getUserMedia','clipboard','http:','https:'):
            if y in t:H.append(f'{os.path.relpath(f,B)}: yasak kod {y}')
    if 'setBlockNetworkLoads(true)' not in open(M+'java/com/ekranarkadasim/Sayfa.java').read():H.append('ağ kilidi kaldırılmış')
    if re.search(r'^\s*(implementation|api|compileOnly)\b',open(B+'/app/build.gradle').read(),re.M):H.append('dış kütüphane eklenmiş; önce incelenmeli')
if H:print('GÜVENLİK KİLİDİ: derleme durduruldu\n - '+'\n - '.join(H));sys.exit(1)
print('güvenlik denetimi temiz')
