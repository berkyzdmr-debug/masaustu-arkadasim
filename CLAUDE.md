# Masaüstü Arkadaşım
Kullanıcıyla Türkçe, kısa ve sade konuş. Son durum ve açık işler `DEVIR.md` içinde; bir iş bitince onu güncelle. Electron 45.8.3, Windows.

## Harita
- `uygulama/`: çalışan program, güncelleme buradan iner. `main.js` pencereler, simge, ayarlar; `pano.html` pano; `guncelle.js` güncelleme; `basla.js` açılış ve geri alma. `pet.html` ve `masa.exe` ÜRETİLİR, elle değiştirme.
- `kaynak/3b/motor.js` hareketler, `kaynak/3b/u3.js` 3D çizim, `kaynak/3b/resimler.js` petin çizdiği resimler, `kaynak/oyuncak.js` oyuncaklar, `kaynak/yatak.js` yataklar (pet başka ekrandayken ve taşınırken `yatak.html` küçük penceresi gösterir), `kaynak/merak.js` çöp/klasör merakı ve saat başı şekerleme, `kaynak/fare.js` fareyle oyun, `kaynak/yap.py` masaüstüne uyarlama, `kaynak/masa.cpp` pencere ve simge okuyucu.
- `kur/`: ilk kurulum betikleri.

## Değişiklik ve yayın
1. `bash kaynak/derle.sh`
2. Dene: `bash kaynak/dene.sh 10 12 18`; iki ekranla `EKRAN=2 bash kaynak/dene.sh 11 19 20`. Son satır `HATALAR []` olmalı. Her deneme dosyasının ilk satırı neyi denediğini yazar.
3. `python3 kaynak/yayin.py 1.0.17 "yenilik"` sürümü, `surum.json` ve kurulum zip'ini yazar.
4. main dalına göndermek YAYINDIR: panodaki düğme herkese bu sürümü verir. Kullanıcı istemeden gönderme.

## Bilinmesi gerekenler
- Depo herkese açık olmalı, yoksa uygulama güncellemeyi çekemez. Kişisel bilgi, anahtar koyma.
- Bulutta gerçek Windows yok. Denenmeyene "çalışıyor" deme.
- Odak almayan saydam pencerelerde tarayıcının kendi fare olaylarına güvenme (yatak penceresi dahil). Windows 39 pikselden kısa pencereye izin vermiyor.
- Fare bilgisi `masa.exe f` sürecinden gelir (yalnız imleç yeri ve sol düğme); pencere arkadayken tarayıcı fare olayları tutmaya yetmiyordu.
- Pet uygulamaların arkasında durur; önde dururken bilgisayar kasıyordu (kullanıcı bildirdi).
- 30.12.2026: .NET ile yazılmış okuyucu kullanıcının bilgisayarında açılırken çöküyordu (0xE0434352), neden bulunamadı. 1.0.5 ile C++ oldu, pencere ve simge ayrı süreçte. Simgeleri gördüğü kullanıcıda doğrulandı. Panonun altındaki "Tanı" satırı hatayı yazar.
- Electron sürümü değişirse güncelleme düğmesi yetmez, kurulum yeniden gerekir (`kur/kur.ps1` içindeki sürüm ve özet).
- Dosyalara asla dokunulmaz: klasörü "karıştırması" yalnız görüntüdür (kullanıcının isteği). Sallanan simge, gerçek simgenin üstüne çizilen kopyadır.
- Kullanıcının ileriye dönük fikri: aile mantığı (birden çok pet). Şimdilik tek pet.
- Renkler: `kaynak/3b/renk.js`. Yeni renk eklenince `node kaynak/portre.js <klasör>` ve `python3 kaynak/portre.py <klasör>` ile portresi üretilir, `uygulama/pano.html` içindeki RENK listesine de adı yazılır (`dene17.js` eşleşmeyi denetler).
- Bakım: `kaynak/bakim.js` (ihtiyaçlar, mama, fırça, küsme). Sayfaya bağlandığı yerler `kaynak/bakim_yama.json`. Kural: pet küser ama asla ölmez; uygulama kapalıyken ihtiyaçlar 35'in altına düşmez.
- Petlerin kafa, gövde, pati ve kulakları Blender'dan: `kaynak/blender/petler.py` (sanal ortamda `pip install bpy`), çıktısı `kaynak/3b/model.js` ÜRETİLİR. Tüy, renk ve hareket `u3.js` içinde. Hedef düşük bilgisayarlar: pet başına ~55 bin üçgeni (kalite 2) geçme.
- Linux (deneme): `uygulama/masa_linux.js`, `masa.exe`nin karşılığı; X11 ile doğrudan konuşur (derleme yok, `ELECTRON_RUN_AS_NODE` ile çalışır). Kurulum `kur/linux/`, paketi `yayin.py` üretir. Simgeler, çöp/klasör merakı yok. Denemesi: `PET_LINUX=1 bash kaynak/dene.sh 22` (openbox, pcmanfm, xterm, xdotool, x11-utils, scrot gerekir).
- `surum.json` dosya adları `guncelle.js` içindeki kalıba uymalı (küçük harf, rakam, alt çizgi); uymayan ad eski sürümlerde güncellemeyi bozar.
- Telefon (Android): `mobil/`. Sayfalar `uygulama/pet.html` ve `pano.html`den `hazirla.py` ile uyarlanır (`mobil/sayfa/`), pencere Java'da (`PetServisi.java`) yalnız petin çevresi kadardır ve peti izler. Kullanıcı kuralı: ekran ASLA okunmaz, internet yalnız güncelleme içindir; `guvenlik.py` bunu her derlemede zorlar, gevşetme. Yayın: `mobil/yayin.py` (imza anahtarı kullanıcıdadır, depoya KOYMA; anahtar kaybolursa telefonlar güncellenemez). Sayfa denemesi için sahte `Android` nesnesi yeter.
