# Ekran Arkadaşım: gizlilik ve güvenlik

**Ekranı okumaz.** Ekran kaydı, ekran görüntüsü, erişilebilirlik, bildirim okuma, pano, kamera, mikrofon, dosya, rehber ve konum izni yoktur, istemez.

**İzinler ve nedenleri**
- Diğer uygulamaların üzerinde göster: petin ekranda görünmesi. Pencere yalnız petin çevresi kadardır, oradaki dokunuşlar pete gider; geri kalanlar alttaki uygulamaya gider ve Ekran Arkadaşım bunları görmez.
- Ön plan hizmeti ve bildirim: petin siz kapatana kadar yaşaması, "Gizle" ve "Kapat" düğmeleri.
- İnternet ve uygulama yükleme: yalnız "Güncellemeleri denetle" düğmesi. Telefonun kendisi `raw.githubusercontent.com` dışındaki adresleri reddeder (`ag.xml`). Uygulama bilgi göndermez; yalnız sürüm bilgisini ve APK'yı indirir. İnen dosya aynı imzayı taşımıyorsa kurulmaz.

**Güvenlik kilidi.** `guvenlik.py` her derlemede çalışır: yeni izin, ekran okuma kodu, başka internet adresi ya da dış kütüphane eklenirse APK üretilmez.

**Sahtesine dikkat.** Kod herkese açık olduğu için biri değiştirip başka bir uygulama yapabilir; bunu teknik olarak önleyemeyiz. Gerçek sürüm yalnız bu depodadır ve imzasının SHA-256 özeti şudur:

`a53570cc8c9cd085b351d2bbfcc4b8b371a1dae1fc12b4d58bcf74e66b37c8b7`

Denetlemek için: `apksigner verify --print-certs EkranArkadasim.apk`
