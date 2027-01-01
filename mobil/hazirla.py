# uygulama/ içindeki pet.html ve pano.html sayfalarını telefona uyarlar: python3 hazirla.py <çıktı klasörü>
import sys,os,re,shutil,glob,subprocess
B=os.path.dirname(os.path.abspath(__file__));U=B+'/../uygulama/';O=sys.argv[1];shutil.rmtree(O,ignore_errors=True);os.makedirs(O)
E=B+'/../kaynak/node_modules/.bin/esbuild';assert os.path.exists(E),'önce: bash kaynak/derle.sh'
def eskit(k):return subprocess.run([E,'--loader=js','--target=chrome79','--charset=utf8','--log-level=error'],input=k,capture_output=True,text=True,check=True).stdout.replace('</script','<\\/script')
def sayfa(ad,bas,son):
    t=open(U+ad,encoding='utf-8').read();assert t.count('<head>')==1 and t.count('</body>')<=1
    t=t.replace('<head>','<head><meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no">',1)
    i=t.index('<script>');t=t[:i]+'<script>'+open(B+'/sayfa/'+bas,encoding='utf-8').read()+'</script>'+t[i:]
    j=t.rindex('</script>')+9;t=t[:j]+'<script>'+open(B+'/sayfa/'+son,encoding='utf-8').read()+'</script>'+t[j:]
    # eski telefonların tarayıcısı için yeni yazılışlar çevrilir (Chrome 79 ve sonrası yeter)
    t=re.sub(r'(<script>)(.*?)(</script>)',lambda m:m[1]+eskit(m[2])+m[3],t,flags=re.S)
    open(O+'/'+ad,'w',encoding='utf-8').write(t)
sayfa('pet.html','kopru.js','pet_son.js');sayfa('pano.html','kopru.js','pano_son.js')
for f in glob.glob(U+'k_*.png')+glob.glob(U+'r_*.png'):shutil.copy(f,O)
