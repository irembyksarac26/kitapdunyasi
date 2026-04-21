# KitapDünyası 📚

KitapDünyası, modern web teknolojileri ve yazılım mimarisi prensipleriyle (MVC, SRP) geliştirilmiş bir kitap satış platformudur. Bu proje, bir SAP ABAP veritabanı yapısını simüle ederek 11 farklı ilişkisel tablo üzerinden veri yönetimi sağlar.

## 🚀 Özellikler

- **MVC & SRP Mimari:** Temiz kod ve ayrıştırılmış sorumluluklar.
- **FK Çözümleme:** 5 tabloyu (Adres → Cadde → İlçe → İl → Ülke) birleştiren derin adres zinciri.
- **Dinamik İçerik:** 20+ kitap, 10 yazar, 8 yayın evi ve 8 müşteri ile zengin veri seti.
- **Sepet & Favori:** LocalStorage destekli alışveriş deneyimi.
- **Yorum Sistemi:** Kullanıcı değerlendirmeleri ve yıldız puanlama.
- **Admin Paneli:** Detaylı istatistikler ve SAP tablo eşleşmeleri (Şifre: `admin`).
- **Responsive Tasarım:** Mobil, tablet ve masaüstü uyumlu arayüz.
- **Dark Mode:** Göz yormayan gece modu seçeneği.

## 💻 Teknolojiler

- **Dil:** Pure JavaScript (ES Modules)
- **Stil:** Vanilla CSS (Responsive & Variables)
- **Mimari:** MVC (Model-View-Controller)
- **Veri:** LocalStorage & Hardcoded JSON

## 🛠️ Kurulum

Proje statik dosyalardan oluşmaktadır. `index.html` dosyasını bir tarayıcıda açmanız yeterlidir. Herhangi bir `npm install` veya build işlemi gerektirmez.

## 📁 Klasör Yapısı

- `src/models/`: Veri katmanı ve iş mantığı.
- `src/views/`: Kullanıcı arayüzü bileşenleri.
- `src/controllers/`: Olay yönetimi ve yönlendirme.
- `src/utils/`: Yardımcı fonksiyonlar.
- `src/styles/`: Temalandırma ve responsive CSS.

## 🖋️ Yazar

İrem Büyüksaraç
