## Umut Eren Akbaş — Portfolio

Kişisel portfolyo sitesi: modern, animasyonlu ve interaktif. Vanilla HTML/CSS/JS + ödül sitesi stack'i (GSAP + ScrollTrigger + Lenis + Three.js) — framework yok, build adımı yok.

### Öne çıkanlar
- 🎬 Sinematik preloader: %0→100 sayaç + harf harf isim + yukarı wipe geçişi (GSAP)
- 🔤 Text scramble: bölüm başlıkları şifre çözülür gibi decode olur
- 📌 Pinned yatay proje vitrini: Projeler bölümü ekrana sabitlenir, kartlar scroll ile yatay kayar (ScrollTrigger pin + scrub, <900px'te grid'e döner)
- 📖 Storytelling: Hakkımda metni scroll progress'e bağlı kelime kelime aydınlanır (scrub)
- 🎢 Hero çıkış parallax'ı (scrub) + scroll hızına göre eğilen marquee'ler (velocity skew)
- 🌌 Canlı Three.js sahnesi: parçacık alanı + imleci takip eden wireframe şekiller + scroll ile dönme
- 🧈 Lenis smooth scroll, GSAP ticker'a bağlı (ödül sitesi standardı)
- 🍔 Tam ekran menü, sonsuz marquee'ler, ghost başlıklar (parallax), film grain
- 🖱️ İmleç proje kartlarında büyüyüp "GÖR" etiketi gösterir; manyetik butonlar
- 💌 Dev "Birlikte çalışalım ↗" CTA (hover'da gradyan dolgu)
- 🎯 Tek easing (`power3.inOut`) + tutarlı süre ölçeği — motion direction
- 🌀 Sayfa ekseni eğilmesi: bölümler scroll'da 3D perspektifle dönerek girer/çıkar
- 🗂️ Tam ekran proje case study: dev ghost başlık, indeks (01/05), galeri, metrik grafiği, ←/→ klavye ve buton gezinmesi
- ♿ Animasyonlar varsayılan açık; `?motion=off` ile tamamen kapatılabilir
- 🌌 Three.js 3D arka plan: parçacık alanı + wireframe torus knot / icosahedron
  - Mouse ile parallax, scroll ile dönme ve sürüklenme ("3D scrolling")
- ⌨️ Hero'da rotating typing efekti + canlı kod yazan terminal kartı
- 🃏 Proje kartlarında 3D tilt + ışık süzmesi (glare) efekti
- ✨ Scroll'da reveal animasyonları, sayaçlı istatistikler, animasyonlu skill barları
- 🧲 Manyetik butonlar, özel imleç (desktop), scroll progress bar, back-to-top
- 🌗 Light/Dark tema (kalıcı seçim, 3D sahne renkleri temayı takip eder)
- 🌍 Dil seçici (TR/EN)
- 📊 Proje modalında Chart.js metrik grafiği
- ♿ `prefers-reduced-motion` desteği: animasyonlar ve 3D sahne otomatik kapanır

### Yapı
```
index.html        — tüm bölümler + inline proje verisi (file:// fallback)
css/style.css     — tema değişkenleri, animasyonlar, responsive
js/main.js        — i18n, tema, projeler, modal, grafik
js/effects.js     — motion motoru: GSAP/ScrollTrigger/Lenis, preloader, scramble, pin/scrub, tilt, imleç
js/scene3d.js     — Three.js arka plan sahnesi (ES module, CDN importmap)
data/projects.json— sunucudan servis edilirken kullanılan proje verisi
```

### Yerelde çalıştırma
```
python -m http.server 4173
# http://localhost:4173
```
Not: `file://` ile açılırsa site çalışır ancak 3D sahne (ES module CORS kısıtı) devre dışı kalır.
