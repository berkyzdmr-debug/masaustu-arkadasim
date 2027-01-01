#!/usr/bin/env bash
# Masaüstü Arkadaşım, Linux kurulumu / Linux installer. Kaldırmak için / to remove: ./kur.sh --kaldir
# Yalnız kendi klasörüne kurar (~/.local/share/masaustu-arkadasim), yönetici izni istemez. / Installs only into your home folder, no root needed.
set -euo pipefail
surum=45.8.3
hedef="${XDG_DATA_HOME:-$HOME/.local/share}/masaustu-arkadasim"
kisayol="${XDG_DATA_HOME:-$HOME/.local/share}/applications/masaustu-arkadasim.desktop"
oto="${XDG_CONFIG_HOME:-$HOME/.config}/autostart/masaustu-arkadasim.desktop"
burasi="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
hata(){ echo; echo "  $1" >&2; exit 1; }
durdur(){ pkill -u "$(id -u)" -f "^$hedef/masaustu-arkadasim" 2>/dev/null || true; sleep 1; }
if [ "${1:-}" = --kaldir ]; then durdur; rm -rf -- "$hedef"; rm -f -- "$kisayol" "$oto"; echo "  Kaldırıldı. / Removed."; exit 0; fi
[ "$(id -u)" != 0 ] || hata "sudo olmadan çalıştır. / Run without sudo."
case "$(uname -m)" in
 x86_64) tur=x64; ozet=274b637d90afc70e027efac2423161769b4ccc953c3af248d0287af6e6fe5d4c;;
 aarch64) tur=arm64; ozet=25f49e194042f771abd72b5524ed4750112d4da7101a3ee35f788c8ddbe1f447;;
 *) hata "Bu işlemci desteklenmiyor / Unsupported CPU: $(uname -m)";;
esac
for k in curl unzip sha256sum; do command -v $k >/dev/null || hata "Önce '$k' kur. / Please install '$k' first."; done
[ -f "$burasi/app/main.js" ] || hata "Dosyalar eksik, arşivi yeniden aç. / Files are missing, extract the archive again."
if [ "$(cat "$hedef/version" 2>/dev/null)" = $surum ] && [ -x "$hedef/masaustu-arkadasim" ]; then echo "  1/3  Altyapı zaten kurulu. / Runtime already installed."; durdur
else
 echo "  1/3  Altyapı indiriliyor (yaklaşık 120 MB, bir kez)... / Downloading the runtime (once)..."
 gecici="$(mktemp -d)"; trap 'rm -rf -- "$gecici"' EXIT
 curl -L --fail --retry 3 --progress-bar -o "$gecici/e.zip" "https://github.com/electron/electron/releases/download/v$surum/electron-v$surum-linux-$tur.zip" || hata "İndirilemedi. / Download failed."
 echo "$ozet  $gecici/e.zip" | sha256sum -c --quiet - || hata "İnen dosya bozuk. / The download is corrupted."
 durdur; rm -rf -- "$hedef"; mkdir -p "$hedef"; unzip -q "$gecici/e.zip" -d "$hedef"
 mv "$hedef/electron" "$hedef/masaustu-arkadasim"; rm -f "$hedef/resources/default_app.asar"
 find "$hedef/locales" -type f ! -name tr.pak ! -name en-US.pak -delete
fi
echo "  2/3  Dosyalar yerleştiriliyor... / Copying files..."
rm -rf -- "$hedef/resources/app"; cp -r "$burasi/app" "$hedef/resources/app"; cp "$burasi/baslat.sh" "$burasi/kur.sh" "$hedef/"; chmod +x "$hedef/baslat.sh" "$hedef/kur.sh"
echo "  3/3  Kısayol oluşturuluyor... / Creating the shortcut..."
mkdir -p "$(dirname "$kisayol")"
cat > "$kisayol" <<D
[Desktop Entry]
Type=Application
Name=Masaüstü Arkadaşım
Comment=Masaüstünde yaşayan 3D pet / A 3D pet living on your desktop
Exec="$hedef/baslat.sh"
Icon=$hedef/resources/app/simge.png
Categories=Amusement;Game;
D
echo; echo "  Hazır! Uygulama menüsünde: Masaüstü Arkadaşım"; echo "  Done! Find \"Masaüstü Arkadaşım\" in your app menu."; echo "  Kaldırmak için / To remove: $hedef/kur.sh --kaldir"
if [ -n "${DISPLAY:-}" ]; then nohup "$hedef/baslat.sh" >/dev/null 2>&1 & fi
