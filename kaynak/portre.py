# portre.js çıktısını kırpar: python3 portre.py <klasör>
import sys,glob,os
from PIL import Image
K={'keci':(140,108,362,330),'kedi':(178,128,364,314),'tilki':(184,112,370,298),'panda':(160,140,340,320),'ejder':(176,148,352,324)}
for f in glob.glob(sys.argv[1]+'/*_*.png'):
    k,r=os.path.basename(f)[:-4].split('_')
    Image.open(f).crop(K[k]).resize((128,)*2 if r=='ilk' else (112,112),Image.LANCZOS).save(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','uygulama',f'k_{k}.png' if r=='ilk' else f'r_{k}_{r}.png'),optimize=True)
