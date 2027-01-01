#!/usr/bin/env bash
# Sahte masaüstünde deneme: bash kaynak/dene.sh 10 [12 18 ...]   İki ekranla: EKRAN=2 bash kaynak/dene.sh 11 19 20
# Gerekenler: node, xvfb. Electron ilk seferde kaynak/arac klasörüne iner. Aynı anda en çok 3 deneme koş.
cd "$(dirname "$0")"; K=$PWD
[ -x arac/node_modules/.bin/electron ] || { mkdir -p arac; (cd arac && npm init -y >/dev/null && npm i electron@45.8.3 >/dev/null 2>&1 && node node_modules/electron/install.js >/dev/null 2>&1); }
O=${CIKTI:-$(mktemp -d)}; mkdir -p "$O"; EN=1000x762x24
if [ "$EKRAN" = 2 ]; then EN=1920x1080x24; export PET_EKRAN='[{"id":1,"scaleFactor":1,"bounds":{"x":0,"y":0,"width":1000,"height":800},"workArea":{"x":0,"y":0,"width":1000,"height":760}},{"id":2,"scaleFactor":1,"bounds":{"x":1000,"y":50,"width":800,"height":900},"workArea":{"x":1000,"y":50,"width":800,"height":860}}]'; fi
bir(){ if [ "$PET_LINUX" ]; then X="(openbox & sleep .7; exec pcmanfm --desktop)"; fi; CIKTI="$O" PANO_KAL=1 PET_DENE="$K/dene$1.js" timeout "${SURE:-58}" xvfb-run -a -s "-screen 0 $EN" bash -c "${X:-true} & P=\$!; sleep 1.5; \"\$@\"; R=\$?; kill \$P 2>/dev/null; exit \$R" _ arac/node_modules/.bin/electron --no-sandbox --user-data-dir="$(mktemp -d)" --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader ../uygulama 2>&1 | grep --line-buffered -vE "ERROR:|dbus|libva|^$" > "$O/sonuc_$1.txt"; }
for n in "$@"; do bir "$n" & done; wait
for n in "$@"; do echo "== dene$n"; cat "$O/sonuc_$n.txt"; done; echo "resimler: $O"
