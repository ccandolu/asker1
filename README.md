# IRON SECTOR V4 • Serbest savaş

Türkçe tek oyunculu gerçek zamanlı strateji prototipi. Herhangi bir görev, zaman sınırı veya otomatik bitiş yok. Harita boş kalsa bile iki tarafa birlik ekleyebilirsiniz.

## GitHub Pages

1. ZIP dosyasını bilgisayarınızda açın. Arşivin içindeki tüm dosyaları aynı klasör düzeyinde GitHub deponuza yükleyin. index.html yayın dizininin kökünde olmalı. 0.glb ve 1.glb dâhil bütün oyun dosyalarını koruyun.
2. Settings → Pages → Deploy from a branch → main → / (root) → Save. Yayın tamamlandığında Pages adresini açın. Eski sürüm görünürse sayfayı önbelleği atlayarak yenileyin.
3. Yerel deneme için bu klasörde python3 -m http.server 8000 çalıştırıp tarayıcıda http://localhost:8000 adresini açabilirsiniz. Dosyaya çift tıklamak tarayıcının GLB ve ses dosyalarını engellemesine yol açabilir.

Sunucu uygulaması, API anahtarı ve kurulum gerekmez. WebGL ile WebAssembly destekli güncel tarayıcı gerekir. Tüm bağımlılıklar yereldir. Telefon için yatay ekran ve Performans ayarını kullanın.

## Hazırlık ve üs

Karma kuvvet ile iki üs birbirinden uzakta başlar. Her tarafta 12 piyade, bir sıhhiyeci, bir zırhlı, bir tank, bir ambulans ve bir helikopter vardır. Harita kenarı 1, 2, 4 veya 8 km olabilir. Başlangıçta her iki tarafta ateş kilitlidir. Rakip birlikler kendi bölgesinde hareket eder ve kazı yapar. Varsayılan süre sınırsızdır. Hazırım ile çatışma izni verin veya 3, 5, 10, 15 dakika seçin. Hız çarpanı hazırlık saatine de uygulanır. Saha aktif düğmesi ateşkesi açıp kapatır. Kendi birimlerinize emir verebilir veya Tümü ve Otonom ile kendi başlarına ilerlemelerini sağlayabilirsiniz.

Mini haritaya dokunarak uzak noktaya gidin. Üs ve Merkez kamerayı taşır. Üs / Birlik menüsündeki konum listesinden tren, pist ve nehirli bölgelerde iskele ile baraja gidebilirsiniz. Bu yapılar ve sivil araçlar çevre ayrıntılarıdır. Alanın tamamı aynı anda çizilmez. Orman ve yüzey ayrıntıları kamera çevresinde oluşturulur. Geniş haritaların dış bölgelerinde yerleşimler seyrektir.

Sınırsız modda iki tarafa doğrudan birim yerleştirebilirsiniz. Üretim ve ikmal seçeneğinde her yapı 250 kredi ve 120 malzeme harcar. Düz bir arazi seçin. Birlik üretirken ilgili tesise 60 metre yakın bir konuma dokunun. Kışla piyade, hastane sıhhiye ve ambulans, atölye tank ve zırhlı, heliport helikopter üretir. Birimler süre sonunda belirir. Karargâh kredi sağlar. Enerji tesisi üretim gelirini destekler. İkmal deposu yakınındaki birimler mühimmat ve yakıt alır. Atölye yakınındaki araçlar ve hastane yakınındaki piyadeler iyileşir.

## Saha komutları

- Bir birime dokunarak onu seçin. Seç düğmesiyle veya Shift basılıyken sürükleyerek bir alan seçin. Ctrl ve 1–5 ile özel grup kaydedin. Shift ve aynı rakamla çağırın. Bu gruplar sadece açık oturumda saklanır.
- Hat kaz ile art arda noktalar seçerek kesintisiz bir kazı emri oluşturun. Bitirmek için aynı düğmeye tekrar dokunun. Kat değiştir iki katlı bir binada üst veya alt kata geçer. Üs / Birlik menüsünde çıkış, üsse dönme, araç bağlama ve helikopter iniş komutları bulunur.
- Araç bağla için birbirinden en çok 14 metre uzakta iki kara aracı gerekir. Öndeki aracı tek seçin. Bağlantıyı aynı komutla çözün. İniş yapan helikopter hareket emriyle kalkar.
- Savaş sisi rakip birim görünürlüğünü sınırlar. Gün döngüsü ışığı değiştirir. İzleme seçeneği her iki tarafın yapay zekâsını açar. Sinematik takip seçilen birimin çevresinde döner. Video kaydı destekleyen tarayıcılarda sadece 3B görüntüyü kaydeder. Aynı düğmeye tekrar basarak indirin.

## Deneme alanı

- Başlangıç düzeninden **Fizik denemesi** ve bölgeden Karanlıkdere seçin. Hasarlı evi, iki siper bölümünü, tankı ve yaralıyı görün. Sıhhiyeci müdahale eder. Önce Hazırım düğmesine basın. ZIRH seçiliyken Atış düğmesine ve evin üzerine dokunun. Yeniden dolumdan sonra tekrar deneyin. Atış modundan aynı düğmeyle çıkın.
- Ayakta bir ev için piyade seçip Binaya gir komutundan sonra eve dokunun. Ekip kapıya yürür ve iç pozisyonlara geçer. Yakınlaştırınca veya bina tutulduğunda çatı gizlenir. Araziye hareket emri vererek çıkın.
- Araca yakın piyadeler için Bin / İn ile altı kişiye kadar personel bindirin. ZIRH grubunu hareket ettirin. Tekrar Bin / İn ile indirin. Komut ilk uygun zırhlı personel taşıyıcıya uygulanır.
- Siper kaz ile açık arazide iki nokta seçin. Siper ilerledikçe zemin alçalır. Yeni parçaları öncekinin ucundan başlatabilirsiniz. Siper koruma sağlar. İki nokta arası 2–22 oyun birimi olmalı.
- İple çek için yakındaki bir piyade grubunu seçip artı işaretli yaralıya dokunun. Sıhhiyeci ve ambulans yakın yaralılara otomatik yardım eder. Savaşta yaralanan piyadelerin 24 oyun saniyesi vardır. Editörün örnek yaralılarında süre işlemez. Kan izleri kurulumda kapatılabilir.
- İsyancıları seçin ve Tünel ile iki ayrı açık noktaya dokunun. İlk girişin yakınına piyade getirip Geç komutunu verin. Yeraltı düğmesi geçişi takip edebileceğiniz katmanı açar. Yüzeye dön ile komut vermeye devam edin. Kontrgerilla tarafında Keşif, gizlenmiş birimleri 9 saniye için görünür kılar.

## Kontroller ve kayıt

Alttaki düğmeler grup seçer. Seçili gruba tekrar basarak kamerayı taşıyın. Araziye dokunmak hareket emri verir. Piyadeler menzillerindeki hedeflere otomatik ateş eder. Otonom seçili grubu bağımsız harekete geçirir. Dur veya Gizlen ile durdurun. Üs / Birlik menüsünde piyade, sıhhiye, zırhlı, helikopter, tank, örnek yaralı ve ambulans seçenekleri var. Taraf değiştir, Ateşkes ve haritaya ekleme de burada. Birimler, yaralılar ve enkazlar birlikte en çok 110 kayıt tutar.

Sürükle veya WASD ile kamerayı taşıyın. Tekerlek, iki parmak veya +/− ile yakınlaşın. Q/E döndürür. 1–5 grup seçer. H arayüzü açıp kapatır. Boşluk veya Esc duraklatır. Hız düğmesi 1×, 2×, 5×, 15×, 30×, 0,25×, 0,5× arasında geçiş yapar.

Duraklat → Kaydet bir saha kaydını aynı tarayıcıda saklar. Kuruluma dönmeden önce kaydedin. Kaydı aç ile devam edin. V4 kayıtları önceki sürümlerden ayrıdır. Her 60 oyun saniyesinde ayrı bir otomatik kayıt alınır. Üs / Birlik içinden kendi saha kaydınızı JSON biçiminde dışarı aktarabilir ve yükleyebilirsiniz. Yalnızca kendi güvenilir V4 kayıtlarınızı açın. Birlik durumları, bina dayanıklılığı, kraterler, tüneller ve siperler kayıtlıdır. Uçuş halindeki mermiler, parçacıklar, iz dokusu, hareketli enkazların konumu ve devam eden kurtarma emri birebir korunmaz.

## Sınırlar ve lisans

- Askerler özgün, iskeletli GLB modelleridir. Hareketler kodla üretilir. Yaralanmada eklem kısıtları, sürtünme ve yerçekimi uygulanır. Kara araçları ve helikopterler kodla oluşturulan, kamuflajlı ve hareketli parçalara sahip stilize modellerdir. Yoğun sahnelerde ve yüksek hızlarda performans cihaza göre değişir.
- Rapier duvar ve enkaz için kullanılır. Enkaz zemini düz bir çarpışma düzlemidir. Siper ve kraterler görsel yükseklik ağını değiştirir. Piyadeler bu yüzeyi örnekler. Bina yıkımı kademeli panel sistemidir. Katlar ve pencere konumları basitleştirilmiştir. Oda oda hareket, ileri araç çarpışmaları ve tam bina statiği simüle edilmez. Mermi uçuşu basitleştirilmiştir.
- Yeraltı iki giriş arasındaki geçişi gösterir. Gece görüşü ve termal seçenekler görsel filtredir. Çevrim içi oyun, tam şehir simülasyonu ve tekrar düzenleyicisi yoktur.
- Kapak bir konsept görseldir. Dokular ve ağaç görselleri yapay zekâ yardımıyla hazırlanmıştır. Ses efektleri özgün üretimdir.
- engine.js içinde Three.js r160 ve Rapier 3D Compat 0.14.0 bulunur. LICENSE-three.txt ve LICENSE-Rapier.txt dağıtımda kalmalıdır.
