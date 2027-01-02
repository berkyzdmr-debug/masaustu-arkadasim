# Devir notu (31.12.2026, sürüm 1.0.18)

Önce bunu, sonra `CLAUDE.md` dosyasını oku.

## Çalışma biçimi
- Her değişiklik şöyle ilerler: yap, dene, onay alınca yayınla, panodan "Güncellemeleri denetle".
- Gerçek Windows denemesi bulutta yapılamaz. Sorun olursa panonun altındaki "Tanı" satırının ekran görüntüsü en hızlı teşhistir.
- Bu depo herkese açık: notlara kişisel bilgi yazma.

## Olanlar
Beş pet (keçi, kedi, tilki, panda, ejderha), 32 renk, yaşla açılan hareketler, oyuncaklar, yataklar, bakım (mama, oyun, uyku, fırça), simge ve pencere parkuru, tutup fırlatma, ekranlar arası geçiş, fareyi takip ve fareyle oyun, çöp ve klasör merakı, saat başı şekerleme, isim verme, güncelleme düğmesi.

## Kullanıcının çalıştığını söyledikleri
Simgeleri görme, uygulama üstünde 48-60 kare, yatak taşıma, pencerede gezme.

## Gerçek Windows'ta sonucu henüz gelmeyenler
- Çöp kutusuna ve klasöre dosya atınca koşması, simgenin sallanması (1.0.12)
- Fareyle oyun, isim değiştirme (1.0.12), renkler (1.0.13), bakım ve elden besleme (1.0.14)
- Öbür ekrana geçen fareyi takip (1.0.15), yatak ile fare ayrı ekrandayken uyku (1.0.16)

## 1.0.17 ile yayınlandı, gerçek Windows'ta sonucu bekleniyor
- Ragnar: gerçek bir kediden esinlenen beyaz kedi, yeni kedi rengi (`ragnar`). Adı değiştirilemez (kullanıcının isteği); kilit `uygulama/pano.html` içindeki `SABIT` listesinde, denemesi `dene21.js`.
- Petlerin görünüşü (`u3.js`, Blender'sız): yumuşak kenarlı dolgun tüy, derin göz, tüyün üstüne çıkan tasma; bütün portreler yenilendi. Kürk katları azaltıldı, üçgen sayısı %17-20 düştü, buluttaki çizim süresi aynı kaldı. Gerçek ekran kartında ölçülmedi.
- Bütün petler Blender'da modellendi (`kaynak/blender/petler.py` -> `3b/model.js`): dolgun yanak, görünen ağız, oyuk kulak, parmaklı pati. Yayındaki 1.0.16'ya göre tüylü petlerde %68-77 az üçgen. Çizim programları artık saklanıyor (`SAKLI`), pet değişimi bulutta 0,5 sn yerine 0,3 sn; ilk açılış ~1 sn sürebilir.
- Denemeleri aynı anda 3'ten çok koşma: `dene21.js` o zaman yanlış hata veriyor.
- Karıncalanma (kullanıcı bildirdi, 31.12): tüy telleri ekranda 1 pikselden inceydi; program kasılma görünce kaliteyi düşürünce iyice artıyordu. Artık tel ve pul ekran boyuna göre kalınlaşıyor (`uPx`), iç desen yumuşak, varsayılan kat sayısı düşük (`KL`). En düşük kalitede de kasılırsa 30 kareye iniyor (`yap.py`, denenmedi). Kullanıcı isteği: düşük bilgisayarlar da kaldırmalı.
- `dene17.js` bulutta "FARK" yazabiliyor: ekran bir önceki rengi gösterirken bakıyor. 1.0.16'da da aynı.

## 1.0.18: Linux deneme sürümü (yayında, gerçek bilgisayarda sonucu bekleniyor)
- Bulutta (X11, openbox + pcmanfm) kurulum, açılış, pencere üstüne çıkma, fareyle tutma, arkaya/öne geçme, otomatik açılış ve kaldırma denendi. Gerçek Linux masaüstünde (GNOME, KDE, Wayland), sistem simgesinde, çok ekranda ve ölçeklemede denenmedi.
- GNOME'da sistem simgesi görünmeyebilir; uygulamayı menüden yeniden açmak panoyu açar.

## Telefon sürümü (Android 0.1.0 yayında, gerçek telefonda sonucu bekleniyor)
- Ekranda gezen pet, kullanıcı seçti. Simge/pencere parkuru, yatak ve çöp merakı yok. iPhone'da bu tür pet yapılamaz.
- 0.1.0 APK'sı Android 11 sanal telefonda denendi: kurulum, pano, gezme, parmakla sürükleme. Gerçek telefonda, Android 12+ üzerinde, pil ve hız, güncelleme düğmesi denenmedi.
- Linux güncelleme düğmesi bulutta denendi, çalıştı (1.0.1 -> 1.0.18).

## Konuşulan fikirler (yapılmadı)
- Aile: birden çok pet. Kullanıcı ileride istiyor.
- Mevsime göre kıyafet; hızlı yazarken heyecanlanma, uzun süre dokunulmayınca sıkılma. Yalnız önerildi, istenmedi.
- Uygulamayı imzalama ve tanıtım sayfası: kullanıcı "şimdilik dursun, açılma işi sonunda" dedi.

## İndirme
Linux: https://github.com/berkyzdmr-debug/masaustu-arkadasim/raw/main/MasaustuArkadasim-Linux.tar.gz
Android: https://github.com/berkyzdmr-debug/masaustu-arkadasim/raw/main/EkranArkadasim.apk
Windows: https://github.com/berkyzdmr-debug/masaustu-arkadasim/raw/main/MasaustuArkadasim.zip
