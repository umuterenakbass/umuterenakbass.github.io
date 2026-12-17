## Umut Eren Akbaş — Portfolio

Kişisel portfolyo sitesi. Framework ve derleme adımı yok: düz HTML, CSS ve JavaScript; GitHub Pages'te doğrudan çalışır.

### Fikir
Site, bitirme projemdeki pekiştirmeli öğrenme fikrinden yola çıkıyor:

- **Ana ekran:** Flappy Bird oynayan, siz izlerken daha iyi oynayan basitleştirilmiş bir ajan. Her engel bir proje; ajan geçtikçe projenin sonucu açılır. Ziyaretçi dokunarak ya da boşluk tuşuyla kontrolü alabilir.
- **Açılış:** İsim harfleri rastgele dağılmış hâlde (ε = 1, keşif) başlar ve düzene oturur (ε → 0, sömürü). Proje listesi de ekrana girdiğinde aynı şekilde yerleşir.
- **Yetenekler:** Girdileri yetenekler, çıktıları projeler olan bir sinir ağı. Bir projeye gelince onu üreten yetenekler yanar. Mobilde sekmeler ve etiketlere dönüşür.
- TR / EN dil seçimi, mobil uyumlu düzen, `prefers-reduced-motion` desteği.

### Dosyalar
- `index.html`, `css/style.css`
- `js/main.js`: proje verileri, dil, proje listesi, yetenek ağı, açılış animasyonu
- `js/game.js`: ana ekrandaki ajan
- `assets/fonts/`: Instrument Serif, Geist, Geist Mono (OFL)
- `assets/img/`: proje görsellerinin web için küçültülmüş hâlleri

Proje bilgilerini değiştirmek için `js/main.js` içindeki `PROJECTS` dizisini düzenleyin.
