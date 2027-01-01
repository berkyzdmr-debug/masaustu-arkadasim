# Telefon sürümünü yayına hazırlar: EA_ANAHTAR=... EA_SIFRE=... ANDROID_HOME=... python3 mobil/yayin.py 0.1.1 "yenilik 1" "yenilik 2"
# Sürümü yazar, imzalı APK üretir, EkranArkadasim.apk ve mobil/surum.json dosyalarını koyar. main dalına gönderince telefondaki düğme görür.
import sys,os,re,json,hashlib,subprocess,shutil
B=os.path.dirname(os.path.abspath(__file__));s,y=sys.argv[1],sys.argv[2:];assert re.fullmatch(r'\d+\.\d+\.\d+',s) and y,'sürüm ve yenilik yaz';assert os.environ.get('EA_ANAHTAR') and os.environ.get('EA_SIFRE'),'imza anahtarı yok: anahtar olmadan telefonlar güncellemeyi kabul etmez'
IMZA='a53570cc8c9cd085b351d2bbfcc4b8b371a1dae1fc12b4d58bcf74e66b37c8b7'
p=B+'/app/build.gradle';t=open(p).read();kod=int(re.search(r'versionCode (\d+)',t)[1]);eski=re.search(r"versionName '([^']+)'",t)[1]
if eski!=s:kod+=1
t=re.sub(r'versionCode \d+',f'versionCode {kod}',t);t=re.sub(r"versionName '[^']+'",f"versionName '{s}'",t);open(p,'w').write(t)
subprocess.run(['gradle','--no-daemon','-q','assembleRelease'],cwd=B,check=True);a=B+'/app/build/outputs/apk/release/app-release.apk'
v=sorted(os.listdir(os.environ['ANDROID_HOME']+'/build-tools'))[-1];c=subprocess.run([os.environ['ANDROID_HOME']+f'/build-tools/{v}/apksigner','verify','--print-certs',a],capture_output=True,text=True,check=True).stdout
assert IMZA in c,'APK yanlış anahtarla imzalandı'
shutil.copy(a,B+'/../EkranArkadasim.apk');json.dump({'surum':s,'kod':kod,'sha256':hashlib.sha256(open(a,'rb').read()).hexdigest(),'yenilik':y},open(B+'/surum.json','w'),ensure_ascii=False,indent=1);print(s,'kod',kod,os.path.getsize(a),'bayt')
