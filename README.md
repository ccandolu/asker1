# IRON SECTOR V6 — Open Warfare

## GitHub Pages

ZIP içeriğini açın. index.html, engine.js, modeller, sesler ve diğer dosyalar aynı seviyede olmalı. Depo ayarlarından Pages → Deploy from a branch → main → / (root) seçin. Proje alt dizininde de çalışır. Yerelde python3 -m http.server 8000 ile deneyebilirsiniz. WebGL ve WebAssembly gerekir. İlk yüklemede tüm verilerin inmesini bekleyin. Destekleyen tarayıcılarda çevrimdışı önbellek ve ana ekrana ekleme vardır.

## V6 hızlı rehber

- Yeni dünya → Dünya, Atmosfer, Taraflar, Simülasyon. Yeni kod her seferinde üretilir. Yeniden oluşturmak için aynı kodu, coğrafyayı, yoğunlukları ve taraf düzenini kullanın. Önizleme ayar değişiminden sonra yenilenir. İlk kurulumda ses için ekrana dokunun.
- Sol üstte durum ve Akış, ortada tarih ve Hazırım, sağ üstte ses, hız, üs ve duraklatma bulunur. Alt soldaki haritayla gezin, alttan birlik seçin. Sağdaki simgeler dünya, kamera, harita ve emirleri açar. Uzun basış seçime göre emir çarkını açar.
- Çift dokunarak yaklaşın. İki parmakla büyütün, döndürün veya eğin. Üç parmak arayüzü gizler. Normal uzaklaşma 3B kalır. Taktik haritaya geçmek için harita düğmesine basın.
- Kayıtlı dünyalar, üç yuva ve bir otomatik kayıt içerir. İlk otomatik kayıt 60 oyun saniyesinden sonra veya sayfadan ayrılırken alınır. Kayıtlar tarayıcıya ve site adresine bağlıdır. V5 kayıt yuvaları ayrı tutulur. Eski haritaların V6 ile uyumu garanti edilmez.
- Dünya editörü boş harita ve inşa kontrolüyle başlar. Normal çatışma isterseniz son adımda komuta biçimini değiştirin. Dünya panelinden deprem, elektrik kesintisi, onarım, bakım ve birim çıkarma işlemleri yapılır. Binaya giren ekiple Masayı çevir komutu korumayı artırır. Tamamen çöken yapılar otomatik onarılmaz.
- Birlik özelleştirme tüm personele ortak görsel tercihler uygular. Sigara ve uzuv kaybı başlangıçta kapalıdır. Uzuv kaybı durum kaydı, hareket cezası ve basitleştirilmiş iskelet değişimi kullanır. Parmaklar tek tek modellenmemiştir. Dostluk moral etkisi, yaş ve emeklilik oyun takvimine bağlıdır. Emeklilik 55 yaşında pasif duruma geçiştir.
- Fotoğraf modunda zamanı durdurun, bakış açısını ve pozlamayı ayarlayın, yatay, dikey veya kare JPG kaydedin. Bulanıklık tüm kareye uygulanır. Çözünürlük ekranla sınırlıdır.
- Coğrafya ayarları araziyi, ağaçları ve yerleşimleri değiştirir. Merkez, üsler, ana yollar ve köprüler sabit iskeleti korur. Dış alanların detay yoğunluğu değişir. Uzakta yapılar ve ağaçlar sadeleşir, uzaktaki görünür birlikler renkli işaretlere dönüşür. Yakın ve uzak görünümler arasında geçiş farkı görülebilir.
- Görsel profiller renk filtreleridir. Aydınlatmada ACES, yönlü gölge ve yerel ışık kullanılır. HDRI, SSAO, kademeli gölge, hacimsel ışık ve tam ekran bloom uygulanmamıştır. Kuşlar çevresel animasyondur. Tüm sivil yaşam ve biyolojik ihtiyaçlar bağımsız olarak modellenmez. Çevre sesleri ve silahlar yerel sesler ve sentez kullanır.

## İlk oyun

Karma kuvvet ile başlayın. Hazırlık varsayılan olarak süresizdir. İki taraf da hazırlıkta ateş edemez. Birlik seçip boş zemine dokunun. Hazırım ile savaşa izin verin. Tümü ve Emirler → Otonom ile kendi tarafınızı da serbest bırakın. İlerleyiş büyük haritalarda uzun sürer. Üstteki hız düğmesi 30 katına kadar çıkar. Saha aktif düğmesi ateşkes verir. Görev ve zorunlu bitiş yoktur.

## Kamera

- Tekerlek, iki parmak, basılı tutulan + / − veya Kamera panelindeki kaydırıcı yakınlığı değiştirir. Eğim ayarı ve sağ tuşla sürükleme bakış açısını değiştirir. Q ve E döndürür. Sürükleme ya da WASD kamerayı taşır.
- M veya Kamera → Tüm harita, uzak görünümü açar. Burada boş bir yere dokununca o noktaya yakınlaşırsınız. Mini harita kamera konumunu değiştirir. F serbest kameraya döner. Asker gözünde ve kokpitte sürükleyerek bakın.
- Kamera rotası için farklı açılarda en az iki kez Kare ekle düğmesini kullanın. Rotayı oynat ile izleyin. H arayüzü gizler. Dokunma ile geri açın. Boşluk veya Esc duraklatır.

## V6 kapsamı ve sınırlar

1. Hazırlık ve kurulum. 1, 2, 4, 8 km kare sahalar, iki taraf, ad, renk, arma, üç konuşlanma bölgesi ve birim sayıları. Taraf başına ilk 55 birim alınır. Toplam 110 kayıt sınırına kayıplar da dahildir.
2. Grafikler. Özgün iskeletli GLB askerler, kamuflaj, kask, telsiz, çanta, ekipman, gölgeler ve çevre dokuları. Görseller stilize 3B düzeyindedir.
3. Personel. Yürüme, çömelme, sürünme, moral, yorgunluk, teslim, yaralanma ve eklem kısıtlı düşme. Kan kapatılabilir.
4. Araçlar. Tank, zırhlı, kamyon, pickup, ambulans, helikopter, çekici ve iş makinesi. Üs / Birlik menüsüyle eklenir. Hareket, dönme, eğim ve süspansiyon yaklaşık modellerdir. Asker binişleri kısa durum geçişleridir.
5. Harita. Üç bölge, dağlar, köyler, tarla, nehir, tren, pist, dükkânlar ve nehirli haritalarda baraj ile iskele. Dış bölgelerde yapılar seyrektir. Sahil ve büyük şehir için ayrı haritalar bulunmaz.
6. Yapılar. Emirler → Binaya gir ile bir seferde altı piyade. Kat ve çıkış emirleri Üs / Birlik menüsündedir. Hasar bölgeseldir. Bina statiği, oda oda dolaşım, cam ve kat yıkımı basitleştirilmiştir.
7. İnşa. Siper kaz ile iki nokta, Hat kaz ile art arda 2–22 m aralıklı noktalar seçin. İsyancılar iki girişli tünel kurabilir. Karargâh, kışla, hastane, ikmal, atölye, enerji ve heliport kurulabilir. Ekonomide üretim ilgili tesisin 60 m çevresinde yapılır.
8. Yapay zekâ. Üç davranış profili, görüş, mesafe, moral, otomatik yardım ve engel çevresinde rota hesabı. Sıkışık oluşumlarda veya düzenlenmiş arazide yeniden emir gerekebilir.
9. Ses. Özgün silah, patlama ve helikopter kayıtlarıyla sentezlenen adım, rüzgâr, yağış ve motor sesi. Türkçe anonslar cihazın desteklediği seslere bağlıdır.
10. Komuta. Uzun basarak dairesel menüyü açın. Emirler → Seç veya Shift ile alan seçin. Ctrl ve 1–5 grubunuzu saklar. Shift ve aynı numara grubu çağırır. Rota ile parmağınızı kaldırmadan yol çizin.
11. Kamera. Serbest, drone, asker, araç, sinematik ve kokpit görünümü. Kokpit göstergeli sürücü bakışıdır. Tam araç içi modeli bulunmaz. Gece ve termal görüntü filtreleri duraklatma menüsündedir.
12. Süreklilik. Üç yerel yuva ve ayrı otomatik kayıt. Başlangıçta yuva seçin. Duraklat → Dünyayı kaydet. Üs / Birlik → Sahayı indir ile JSON yedeği alın. Yalnızca kendi V6 kayıtlarınızı açın. Uçuş hâlindeki mermiler, hareketli parçalar, tüm izler ve animasyon anları korunmaz. Kapalıyken oyun süresi geçmez.
13. Birim dosyası. Birim adına dokunarak yaş, rütbe, tecrübe, beceri, durum ve son hasarları görün. Fotoğraf, madalya ve ayrıntılı biyografi yoktur.
14. Sağlık. Yakın yaralıya İple çek emri verin. Öncesinde Tahliye tercihini etkinleştirirseniz taşıma ve hastanede tedavi uygulanır. Ambulans da yakın yaralıya yardım eder. Hastane başına altı yatak. Ayrı ameliyat ve iki kişilik sedye koreografisi yoktur.
15. Doğa. Mevsim ve yağış, gün döngüsü, bitki hareketi, kar tonu ve su seviyesinde değişim. Heyelan ve gerçek sel akışı modellenmez.
16. Hasar. Motor, aktarma, lastik, palet veya rotor gibi parça durumları takip edilir. Atölye yakınında bakım yapılır. Her parçanın bağımsız katı cisim simülasyonu yoktur.
17. Üs. Tesisler, enerjiye bağlı aydınlatma, ikmal, üretim ve hazırlık davranışları. Dinlenme, konuşma gibi bazı etkinlikler durum olarak gösterilir.
18. Sivil yaşam. Yayalar, sivil trafik, otobüs, acil servis araçları, sinyaller ve dükkânlar görsel çevre öğeleridir. Tam nüfus ve trafik simülasyonu yoktur.
19. Editör. Dünya menüsünde aracı seçip Haritada uygula düğmesine basın. Yol ve nehir için ardışık noktalar seçin. Bina, mahalle, fabrika, orman, köprü, göl ve yükseklik araçları vardır. Düzenleme bittiğinde Dünya menüsünden çıkın. Dünya kodu araziyi çeşitlendirir. Her oyunda farklı yol ağı üretilmez.
20. Çevre. Rapier enkaz, arazi deformasyonu, krater, duman, ateş, geçişi kapanan köprü, iz ve toz efektleri. Bazı çevre dekorları çarpışmasızdır. Yapay su ve köprülerin geçişi sınırlıdır.
21. Yönetmen. Olay takibi, dondurma, yavaş çekim ve son 30 oyun saniyesinin harita üzerinde hareket tekrarı. Video kaydı tarayıcının MediaRecorder desteğiyle sessizdir. Aynı düğmeyle bitirin. 9∶16 seçeneği dikey kırpma yapar.
22. Raporlar. Dünya → Saha raporu üzerinden personel, araç, ekonomi, hasar ve tedavi özetleri.
23. Serbest dünya, izleyici, komutan, yönetmen, inşa ve kalıcı dünya ortak simülasyonu farklı kontrol ayarlarıyla kullanır. İnşa modunda çatışma kilitlidir.
24. Performans. Three.js, Rapier WASM, harita çiziminde Web Worker, kamera çevresinde arazi güncellemesi, uyarlanan çözünürlük ve 30/60 FPS hedefleri. Hız cihaza bağlıdır. Telefonda Düşük ve yatay ekran önerilir.

Three.js r160 ve Rapier 3D Compat 0.14.0 lisansları pakettedir. Kapak konsept görselidir. Yerel dosyalar dışında oyun sunucusu veya API anahtarı gerekmez.
