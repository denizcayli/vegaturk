# VEGA TURK — Kurumsal Web Sitesi

Vega Türk modern, yüksek performanslı ve responsive kurumsal web uygulaması.

---

## 🚀 Kullanılan Teknolojiler

| Teknoloji / Kütüphane | Kullanım Amacı & Açıklama |
| :--- | :--- |
| **HTML5 & Semantic Markup** | Erişilebilir, SEO uyumlu ve modüler sayfa yapısı |
| **Vanilla CSS (Modern CSS3)** | Özel Glassmorphism UI, CSS Flexbox/Grid, CSS Değişkenleri, Animasyonlar |
| **Vanilla JavaScript (ES6+)** | Sıfır bağımlılık gerektiren dinamik etkileşimler, slider/rail kart kontrolü |
| **Bootstrap 5.3** | Grid düzeni ve temel responsive yardımcı sınıflar |
| **Motion.dev (Motion)** | Akıcı scroll ve giriş animasyonları (JS tabanlı) |
| **TCMB Döviz API / i18n** | Canlı canlı döviz kuru akışı ve TR/EN çoklu dil altyapısı |

---

## 📁 Proje Dosya Yapısı

```
Vega Türk/
├── index.html            # Ana Sayfa (Hero, Neden Biz, Sektörler, Ofisler, Fuarlar)
├── hakkimizda.html       # Hakkımızda ve Kurumsal Değerler Sayfası
├── iletisim.html         # İletişim ve Şubelerimiz Sayfası
├── yakinda.html          # Yapım Aşaması / İletişim Yönlendirme Sayfası
├── css/
│   └── vega.css          # Tüm stil tanımları, renk paletleri ve responsive kurallar
├── js/
│   ├── vega.js           # Menü, kaydırma, slider ve etkileşim mantığı
│   ├── i18n.js           # Türkçe / İngilizce dil sözlüğü ve çeviri motoru
│   └── doviz.js          # Canlı döviz kurları çekim mantığı
├── images/               # Şirket logosu, ikonlar ve görsel varlıklar
│   └── foto/             # Sektör, kadro, ofis ve temsilcilik fotoğrafları
└── README.md             # Proje dokümantasyonu
```

---

## ⚡ Hızlı Başlangıç & Yayına Alma

Herhangi bir derleme (build) veya `npm` kurulumu gerektirmez.

1. **Yerel Önizleme**: `index.html` dosyasına çift tıklayarak doğrudan tarayıcınızda açabilirsiniz.
2. **Yerel Sunucu (İsteğe Bağlı)**:
   ```bash
   npx serve .
   ```
3. **Sunucuya Yükleme**: `index.html`, `hakkimizda.html`, `iletisim.html`, `yakinda.html`, `css/`, `js/` ve `images/` klasörlerini sunucunuza (cPanel, FTP, Vercel, Netlify) yüklemeniz yeterlidir.
