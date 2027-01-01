# Yayına hazırlar: python3 kaynak/yayin.py 1.0.3 "yenilik 1" "yenilik 2"
# Sürümü yazar, surum.json üretir. Sonra commit edip main dalına gönderince herkes güncellemeyi görür.
import sys,os,json,hashlib,re
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
s,y=sys.argv[1],sys.argv[2:];assert re.fullmatch(r'\d+\.\d+\.\d+',s) and y,'sürüm ve yenilik yaz'
p='uygulama/package.json';j=json.load(open(p));j['version']=s;open(p,'w').write(json.dumps(j,ensure_ascii=False)+'\n')
k='kur/kur.ps1';t=open(k,encoding='utf-8-sig',newline='').read();t=re.sub(r"DisplayVersion '[\d.]+'",f"DisplayVersion '{s}'",t);e=re.search(r"\$surum='([\d.]+)'",t)[1];open(k,'w',encoding='utf-8-sig',newline='').write(t)
d={f:hashlib.sha256(open('uygulama/'+f,'rb').read()).hexdigest() for f in sorted(os.listdir('uygulama'))}
json.dump({'surum':s,'altyapi':e,'yenilik':y,'dosyalar':d},open('surum.json','w'),ensure_ascii=False,indent=1);print(s,len(d),'dosya')
import zipfile
z=zipfile.ZipFile('MasaustuArkadasim.zip','w',zipfile.ZIP_DEFLATED,compresslevel=9);a='MasaustuArkadasim/'
z.write('kur/KUR.bat',a+'KUR.bat')
for f in('kur.ps1','kaldir.ps1'):z.write('kur/'+f,a+'dosyalar/'+f)
for f in sorted(os.listdir('uygulama')):z.write('uygulama/'+f,a+'dosyalar/'+(f if f=='masa.exe' else 'app/'+f))
z.close()
import tarfile
def izin(t):t.uid=t.gid=0;t.uname=t.gname='';t.mode=0o755 if t.name.endswith('.sh') else 0o644;return t
with tarfile.open('MasaustuArkadasim-Linux.tar.gz','w:gz') as t:
    for f in('kur.sh','baslat.sh'):t.add('kur/linux/'+f,a+f,filter=izin)
    for f in sorted(os.listdir('uygulama')):
        if f not in('masa.exe','simge.ico'):t.add('uygulama/'+f,a+'app/'+f,filter=izin)
