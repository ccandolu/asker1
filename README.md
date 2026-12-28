# IRON SECTOR V9 • Serbest dünya

GitHub Pages için ZIP dosyasının içeriğini yayın klasörüne çıkarın. index.html en üstte kalmalı. Dosyaları aynı sürümle birlikte yükleyin. HTTPS altında ilk çevrimiçi yüklemeden sonra kaynaklar önbelleğe alınır. Dosyaya doğrudan çift tıklayarak açmak desteklenmez.

## İlk dakika

1. Yeni dünya → Dünya ile harita seçin. Taraflar sayfasından ülkeleri, birim sayılarını ve renkleri ayarlayın. Ordu düzenini kaydet ve getir aynı tarayıcıdaki tek hazır düzeni kullanır.
2. Simülasyon sekmesinde Bağımsız davran ve Uzun varsayılan seçimlerdir. Emir bekle ve Klasik ile başlangıç hareketini ve takviyeleri değiştirebilirsiniz. Klasik, V8 hasar çarpanını kullanır. Yeni hareket ve kamera davranışları her üç seçenekte de geçerlidir.
3. Hazırlıkta serbest piyade yakın çevrede dolaşır. Hazırım düğmesinden sonra standart saha düzenlerinde boşta kalan birlikler bağımsız hareket eder. Konum emri alan piyade hedefe vardıktan sonra yeniden karar verebilir. Kalıcı konum için Bekle kullanın. Bağımsız ile yeniden hareket ettirin.
4. Alt sırada bir grubu, ardından isim ve can düğmesini seçin. Karttan kişiyi veya aracı seçin. Yönet, Kendin sür veya Uçur ile dokunmatik çubuğu ya da WASD tuşlarını kullanın. Dönüş sağ ve sol, hız ileri ve geri eksenindedir. Silah kullanımı otomatik kalır. Bırak ile komutaya dönün. Kontrol kara araçları, personel ve helikopter içindir. Sabit kanatlı jetler ayrı filo ekranındadır.
5. İki parmağınızla yakınlaşın, çevirin veya birlikte kaydırarak eğimi değiştirin. Masaüstünde sağ fare tuşu ve Q/E de kullanılabilir. Ayarlar ekranında kamera dönüş hızını ve ters yönü seçebilirsiniz.
6. Kamera menüsünde 3B hareket tekrarı son 30 oyun saniyesindeki görünür birlik hareketlerini gösterir. Kaydırıcıyla zamanı değiştirin, kamerayı hareket ettirin ve Canlıya dön ile çıkın. Kaydedilen kamera rotaları dünya kaydına eklenir. Fotoğraf modundaki Maket odağı ekranın üst ve altına kademeli bulanıklık uygular.
7. Kayıtlı dünyalar önce V9 yuvalarına, boş yuvalar için aynı adresteki V8 kayıtlarına bakar. V9 kendi yuvalarına yazar. Dünya paylaşımı için mevcut JSON dışa aktarma ve içe aktarma komutlarını kullanın.

## Denge ve sınırlar

- Uzun modda standart birlik vuruşu hasarı %52, Dengeli modda %78, Klasik modda %100 uygulanır. Çevresel hasar ve patlamalar ayrı hesaplanır. Başlangıçta en az dört uygun birimi olan taraflar, mevcut kuvvetleri başlangıcın %56 veya altına indiğinde en çok sekiz kişilik piyade grupları alır. Sağlık ve helikopter birimleri eşik hesabı dışında kalır. Uzun modda taraf başına üç, Dengeli modda bir grup vardır. Takviyeler arasında en az 35 oyun saniyesi beklenir. Sabit bir savaş süresi yoktur. Boş editör, eğitim alanları, pasif rakip, inşa, hazırlık ve ateşkes sırasında takviye gelmez.
- Araçlar adım boyunca yapılara, yakın çevre ağaç gövdelerine, suya ve tanımlı büyük dekorlara karşı boşluk kontrolü yapar. Dar yerlerde yerel yol arar. Sivil araçlar yavaşlar ve uygun olduğunda kenara çekilir. Her dekor fizik nesnesi değildir. Araç sınırı yaklaşık hesaplanır. Sıkışık geçitler, enkaz, çekme ve sonradan yapılan düzenlemelerde örtüşme veya duraklama görülebilir.
- Jetlerde kalkış ve iniş pistleri sabittir. Ara rota dünya kodu, uçak ve sorti sayısına göre değişir. Üretimden çıkan hava araçlarının farklı eğrileri ve yükseklikleri vardır. Bu araçlar hâlâ görsel devriyedir.
- Ateşkeste yapı onarımı isteğe bağlıdır. Hazırlıkta ve ateşkeste yakınında yangın veya birim bulunmayan hasarlı ana binalar kademeli iyileşir. Tüm şehrin altyapısını yeniden kurmaz.
- 3B tekrar geçmiş koordinat ve yönleri bugünkü sahnede gösterir. Eski animasyon, yıkım, araç durumu, cephane ve patlamaları geriye sarmaz. Fotoğraf efekti optik derinlik simülasyonu değildir.

## Önceki tasarım notlarının durumu

| Alan | Bu pakette kullanılabilenler | Açık kalan ayrıntılar |
|---|---|---|
| Kamera | Dokunma, eğim, dönüş, açı kaydı, takip, uçuş, omuz, kapı, muhabir, bina içi görüşü kesen üst parçaları gizleme | Her duvar için kademeli saydamlık |
| Maket görünümü | Fotoğraf odağı, ağaç salınımı, ıslak yüzey, iz, pus, arazi gölgelemesi, gece ışığı ve patlama parlaması | Her nesneyi etkileyen bulut gölgesi, bütün araçlarda biriken çamur ve toz, tam dinamik gölge kalitesi |
| Şehir | Balkon, anten, klima, yollar, istasyonlar, mağaza ve tabela, sağlık yapıları, demir yolu, liman ve trafik | Her şehir için ayrı sokak planı, kesintisiz kablo ağı, işleyen toplu taşıma, otopark ve itfaiye hizmeti, kapsamlı sivil tahliye |
| Araç | Doğrudan kontrol, gövde ve teker tepkileri, rampa, iniş biniş, ikmal, arıza, çekme, far ve ek gövde ayrıntıları | Her modele özgü yeni 3B gövde, kabin, bağımsız palet fiziği, tüm kapılar, motor çalıştırma, fren ve geri vites animasyonları |
| Personel | Bireysel gezinme, farklı hareket süreleri ve hedefler, moral, yorgunluk, hizmet kaydı, rütbe, tecrübe, mola, sağlık, yardım ve tahliye | Geniş vücut çeşitliliği, tüm günlük davranışların ayrı animasyonları, kalıcı ayrıntılı ortak anılar |
| Hasar | Bina panelleri, çökme, enkaz, krater, siper, iz, köprü kapanması ve bina onarımı | Katlara ayrı taşıyıcı fizik, her camın kırılması, ağaç ve direk devrilmesi, ağırlığa bağlı zemin, bütün köprülerde bükülme ve tam rüzgâr modeli |
| Arayüz | Seçili birim kartı, kişi ve araç seçimi, canlı durum, kısa komutlar, galeri, fabrika ve ordu şablonu | Dokuz kategorinin tümünde ayrı görselli kart şeridi ve mürettebat ekranı |
| Dünya ve yönetmen | Kayıtlar, dışa aktarma, raporlar, 3B hareket geçmişi, fotoğraf, hava değişimi, hasar izleri | Otomatik mevsim geçişi, her ülkeye özgü mimari, tüm olayları geri saran zaman sistemi |
| Mobil | Yatay arayüz, çözünürlük uyarlama, yakın çevre yükleme, kare hızı seçenekleri, tasarruf modu | Gerçek cihazlarda ısınma ve uzun oturum ölçümü, dünyanın tüm simülasyonunu bölgelere ayırma |

Çok oyunculu mod ve ek dublaj bu planın dışındadır. Görev zorunluluğu yoktur.

---

# V8'den devralınan özelliklerin başvuru notları

Aşağıdaki önceki sürüm belgesi, eski seçenekleri bulmak için korunmuştur. V9'da değişen davranışlar için yukarıdaki bölümü kullanın.

# IRON SECTOR V8 — Open Warfare

## İlk kurulum

ZIP içeriğini deponun köküne çıkarın. GitHub Pages için index.html ile modeller, betikler ve sesler aynı dizinde kalmalı. Eski kayıtların üzerine yazılmaz. Yerelde HTTP sunucusundan çalıştırın. Çevrimdışı açmak için ilk yüklemede önbelleğin tamamlanmasına izin verin.

## V8 kısa tur

1. **Yeni dünya** rastgele bir Türkiye profiliyle açılır. Harita profili, su, orman ve yerleşim ayarlarını değiştirin. Yeni dünya kodu seçili profili korur. Rastgele coğrafya farklı profilleri de seçebilir. Dünya editörü boş sahadan başlar.
2. **Taraflar** adımında iki ülkeyi, dönemi ve yerli ya da serbest envanteri seçin. Dönemler oyun dengesine göre yaklaşık sınıflandırılmıştır. Yakın gelecek modelleri konsept olarak işaretlenir. Hazırlık başladığında ateş kapalıdır.
3. **Fabrika simgesi** sağ üsttedir. Atölye çalışırken ürün seçip maliyet ve süreyi kontrol edin. Serbest envanter ithalatı açar. Birden çok sipariş aynı anda işlenebilir. Kara ürünleri atölye yanından yola çıkar. Gemi için deniz gerekir. Üretilen hava ve deniz araçlarını panelden kamera ile takip edebilirsiniz. Geçit düzeni seçeneği birlikleri iki kol hâlinde yürütür.
4. **Dünya → Bölgelere git** ile o sahadaki yerleri gezin. Kesit menüsünden metro, otopark, bodrum, kanalizasyon, mağara veya maden seçin. Geçit kur / geçidi kullan ile iki açık zemin noktası belirleyin. Seçili piyade girişin 5 m yakınındayken aynı düğme geçişi başlatır. Her sahada tek bağlantı vardır. Örnek kesit görünümü kayıtlı bağlantıyı değiştirmez.
5. **Kamera** panelinde omuz, helikopter kapısı, muhabir ve serbest uçuş ek seçeneklerdir. Serbest uçuşta iki parmakla yüksekliği değiştirin. Yeni kamera modundan çıkmak için ekrandaki dönüş düğmesine dokunun.
6. **Envanter galerisi** içinde ülke ve ürün seçin. Modeli sürükleyerek döndürün. Otomatik dönüşü ve yakınlığı panelden ayarlayın.
7. **Ayarlar** içinden FPS sayacı, pil tasarrufu ve titreşimi değiştirebilirsiniz. Titreşim ve tam ekran desteği tarayıcıya bağlıdır.

## Haritalar ve kapsam

- 12 Türkiye profili İstanbul, Ankara, Sakarya Ovası, Konya Ovası, Kapadokya, Erzurum, Trabzon, İzmir, Çanakkale, Şanlıurfa, Bursa ve Antalya'dan esinlenir. 12 başka tema ve özel dünya ile toplam 25 profil bulunur. Haritalar kurgusaldır. Bazı merkezler, meydanlar, yollar ve pistler ortak yerleşim kullanır.
- 20 km seçeneği 20 × 20 km sahadır. Büyük alanlarda dış bölgeler seyrektir. Kamera çevresindeki küçük ayrıntılar 128 metrelik bölümler hâlinde yenilenir. Uzak askerlerin animasyon işlemleri azaltılır. Tüm simülasyon ve dünya verileri bölgelere ayrılmamıştır. Telefonlarda önce 1 veya 2 km ile Standart ya da Ekonomik önerilir.
- On ülkenin galerisinde 42 ürün vardır. Benzer araçlar ve silahlar ortak, stilize sınıf modelleri kullanır. Renk, işaret, personel adı ve bazı gövde ayrıntıları değişir. Bazı bayraklar stilizedir. Oyun gerçek araç verisi, eksiksiz ülke envanteri veya resmî hizmet bilgisi sağlamaz.
- Siparişle eklenen uçaklar ve gemiler görsel devriyedir. Başlangıç filosunun ayrı kalkış, ikmal ve uçuş sistemi vardır. Atölye kapıları ve personel molaları basit animasyonlardır. Yeni dekor binalarına girilemez. Geçişler ve çevresel hasar seçili nesnelerde işler. Yağış, birikinti, yangın, kar, kaya düşmesi ve devrilmiş ağaçlar basitleştirilmiştir.
- Ayrı ülke dublajları, karakter ses paketleri, her modele özel motor kayıtları, ayrıntılı kabinler, gerçek sel ve zemin akışı bu sürümde bulunmaz. Mevcut Türkçe anons desteği cihazın konuşma motorunu kullanır.

## V8 ile başlarken

- Yeni dünya → Dünya adımında araziyi ve ölçeği seçin. Toroslar, Akdeniz, Güneydoğu, Karadeniz, Doğu Anadolu ve Orta Doğu coğrafyaları bölgeden esinlenen kurmaca sahalardır. Dünya kodu yer şekillerini, ormanı ve yerleşim dağılımını etkiler. Nehir ve deniz açılıp kapatılabilir. Bazı yol ve pist konumları sabittir. Büyük haritalarda dış kesimler daha seyrektir.
- Taraflar → Karma kuvvet ile hava filosunu açın. Otomatik devriye hazırlık bitene kadar bekler. Elle başlat seçeneğinde kontrol sizdedir. Sağdaki uçak simgesinden Kalkış veya İzle seçin. İzlerken sürükleyerek açı değiştirin, iki parmakla yaklaşın. Yere dön takipten çıkar.
- Jetler karşılaştığında hava teması, hasar, pilotun paraşütle atlaması ve enkaz oluşumu simüle edilir. N2 nakliye uçağı inişte 80 ikmal ekler. Uçaklar belirlenmiş eğriler üzerinde uçar. Uçuş kumandası, tam aerodinamik ve hava trafik simülasyonu yoktur. Uçağın durumu kaydedilir. Kısa süreli izler ve havadaki atışlar yüklemede sıfırlanır.
- Ayarlar → Manzara için telefonda önce Standart deneyin. Ekonomik, çim ve kaya miktarını azaltır. Gelişmiş yüzey detaylarını artırır. WebGL 2 ve desteklenen renk tamponlarında çevre ışığı, ekran uzayında temas gölgeleri ve egzoz dalgalanması ekler. Ayarı yeni dünya oluşturmadan önce seçin.
- Yakındaki ayak ve diz hareketleri zemin farkına, araçların gövde hareketleri hız ve dönüşe tepki verir. Bunlar yaklaşık animasyonlardır. Uzak yapılar, kayalık giriş, tarım alanları ve pist tesisleri dekor amaçlıdır. Sınırın ötesindeki dağlar görsel arka plandır.

## Mobil sürüm

Aynı paket masaüstü ve dokunmatik cihazlarda çalışır. Telefon ve tablette menü ve saha yatay çalışır. Dikey konumda cihazı döndürme uyarısı görünür. Haritayı tek parmakla taşıyın, çift dokunarak yaklaşın, iki parmakla yakınlaştırın ve döndürün. Birim seçtikten sonra uzun basarak emir çarkını açın. Üç parmakla arayüzü gizleyin. Arka plana geçtiğinizde oyun duraklar.

Mobilde Otomatik ayarı 30 FPS hedefler ve görüntü çözünürlüğünü yüke göre ayarlar. 30, 45 ve 60 FPS seçenekleri bulunur. Pil tasarrufu 24 FPS hedefler. Bunlar hedef değerlerdir. Akıcılık için Düşük, detay için Yüksek seçilebilir. Arazi ve gölge kalitesi değişikliklerinin tamamı dünya yeniden açıldığında uygulanır. V8 kendi kayıt yuvalarını kullanır. Eski V6 ve V7 dünyaları otomatik taşınmaz.


## GitHub Pages

ZIP içeriğini açın. index.html, engine.js, modeller, sesler ve diğer dosyalar aynı seviyede olmalı. Depo ayarlarından Pages → Deploy from a branch → main → / (root) seçin. Proje alt dizininde de çalışır. Yerelde python3 -m http.server 8000 ile deneyebilirsiniz. WebGL ve WebAssembly gerekir. İlk yüklemede tüm verilerin inmesini bekleyin. Destekleyen tarayıcılarda çevrimdışı önbellek ve ana ekrana ekleme vardır.

## V8 hızlı rehber

- Yeni dünya → Dünya, Atmosfer, Taraflar, Simülasyon. Yeni kod her seferinde üretilir. Yeniden oluşturmak için aynı kodu, coğrafyayı, yoğunlukları ve taraf düzenini kullanın. Önizleme ayar değişiminden sonra yenilenir. İlk kurulumda ses için ekrana dokunun.
- Sol üstte durum ve Akış, ortada tarih ve Hazırım, sağ üstte ses, hız, üs ve duraklatma bulunur. Alt soldaki haritayla gezin, alttan birlik seçin. Sağdaki simgeler dünya, kamera, harita, hava filosu ve emirleri açar. Uzun basış seçime göre emir çarkını açar.
- Çift dokunarak yaklaşın. İki parmakla büyütün, döndürün veya eğin. Üç parmak arayüzü gizler. Normal uzaklaşma 3B kalır. Taktik haritaya geçmek için harita düğmesine basın.
- Kayıtlı dünyalar, üç yuva ve bir otomatik kayıt içerir. İlk otomatik kayıt 60 oyun saniyesinden sonra veya sayfadan ayrılırken alınır. Kayıtlar tarayıcıya ve site adresine bağlıdır. V8 kendi yuvalarını kullanır.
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

## V8 kapsamı ve sınırlar

1. Hazırlık ve kurulum. 1, 2, 4, 8, 10 ve 20 km kare sahalar, iki taraf, ad, renk, arma, üç konuşlanma bölgesi ve birim sayıları. Taraf başına ilk 55 birim alınır. Toplam 110 kayıt sınırına kayıplar da dahildir.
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
12. Süreklilik. Üç yerel yuva ve ayrı otomatik kayıt. Başlangıçta yuva seçin. Duraklat → Dünyayı kaydet. Üs / Birlik → Sahayı indir ile JSON yedeği alın. Yalnızca kendi V8 kayıtlarınızı açın. Uçuş hâlindeki mermiler, hareketli parçalar, tüm izler ve animasyon anları korunmaz. Kapalıyken oyun süresi geçmez.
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
