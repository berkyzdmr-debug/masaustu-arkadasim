#!/usr/bin/env bash
# uygulama/pet.html ve masa.exe dosyalarını kaynaktan üretir. Gerekenler: node, python3, g++-mingw-w64-x86-64
set -e; cd "$(dirname "$0")"
[ -d node_modules/esbuild ] || npm i --no-save --no-package-lock three@0.170 esbuild >/dev/null
npx esbuild 3b/u3.js --bundle --minify --format=iife --global-name=U3 --outfile=3b/u3.min.js --log-level=warning
(cd 3b && python3 -I birlestir3.py >/dev/null); python3 -I yap.py; node --check 3b/kontrol.js
x86_64-w64-mingw32-g++ -O2 -s -static -mwindows -o ../uygulama/masa.exe masa.cpp -lole32 -loleaut32 -luuid -lshlwapi -loleacc -ldwmapi -lshell32 -luser32 -lwinmm -lgdi32
for f in main basla guncelle kopru; do node --check ../uygulama/$f.js; done; echo "derlendi"
