# IRON SECTOR • V1.0
Tek oyunculu, Türkçe, WebGL tabanlı gerçek zamanlı strateji prototipi. Harita Karanlıkdere.

## GitHub Pages
1. ZIP'i çıkartın. index.html, game.js, three.min.js, cover.png ve lisans dosyası aynı klasörde kalmalı.
2. Dosyaları GitHub deponuzun ana dizinine yükleyip main dalına kaydedin. ZIP dosyasını yüklemeyin.
3. Settings → Pages → Deploy from a branch → main → / (root) → Save. Yayın tamamlanınca Pages bağlantısını açın.
4. Yerel test için bu klasörde python3 -m http.server 8000 çalıştırıp http://localhost:8000 açabilirsiniz. Derleme veya API anahtarı gerekmez.

## Amaç
Üç dalgada toplam 36 rakibi durdurun. Kırmızı ekip köprüyü tek başına tuttuğunda kontrol saniyede 5 puan azalır. Sadece sizin ekibiniz varsa saniyede 1,8 puan yenilenir. Kontrol sıfırlanırsa veya tüm birlikler kaybedilirse görev biter.

## Kontroller
- Birlik etiketine ya da alt düğmesine dokunun. Aynı düğmeye tekrar basınca kamera birliğe döner. 1–4 tek ekip, 5 tümü.
- Açık zemine dokunun veya sağ tıklayın. Saldırı otomatik. Kalkan hareketi durdurur ve alınan hasarı %36 azaltır. Yeni hareket emri savunmayı sonlandırır.
- Kamera için sürükleyin veya WASD kullanın. Q/E döndürür. Tekerlek, iki parmak ve +/− yakınlaştırmayı değiştirir. Mini haritaya dokunmak kamerayı taşır.
- Boşluk veya Esc ile duraklatın. Hız düğmesi 1×, 2×, 0,5× arasında geçiş yapar.
- İlk dalga 8., ikinci 43., son dalga 78. oyun saniyesinde başlar.

## Kapsam
Menü kapağı yapay zekâ ile üretilmiş konsept görselidir. Oyun içi modeller kodla üretilir. Yalnızca köprü görevi bulunur. Çok oyunculu mod, kayıt, yıkım ve harekât sistemi yoktur. Modern WebGL destekli tarayıcı gerekir.
Three.js r160 MIT lisansı LICENSE-three.txt içindedir.
