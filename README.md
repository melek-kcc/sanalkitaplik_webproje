Bu proje Sanal Kitaplık web sitesidir. Projeyi çalıştırmak için Visual Studio Code üzerinde açıp Live Server eklentisiyle index.html dosyasını tarayıcınızda başlatabilirsiniz. 

# Sanal Kitaplık

**Sanal Kitaplık**, farklı edebiyat türlerindeki kitapları, yazar biyografilerini, sinema uyarlamalarını ve kullanıcı önerilerini tek bir arayüzde sunan çok sayfalı bir web projesidir.

- **Geliştirici:** Melek Keçeci
- **Ders:** BLM2537 · Ağ Tabanlı Programlamaya Giriş

---

## Proje Yapısı

```text
sanal-kitaplik/
├── index.html          # Anasayfa ve görsel kategori menüsü
├── kategoriler.html    # Kategorilere göre kitap listeleri ve uyarlamalar
├── yazarlar.html       # Yazar biyografileri ve eserleri
├── favori.html         # Favori listesi sayfası
├── hakkimizda.html     # Hakkımızda, tablolar ve Öneri/İstek Formu
├── css/
│   └── stil.css        # Renk paleti, Flexbox/Grid düzeni ve medya sorguları
├── image/              # Logo, ikonlar, kitap ve yazar görselleri
└── README.md           # Proje dokümantasyonu
```

---

## Haftalık Gelişim Süreci

- **1. Hafta:** GitHub deposu ve `README.md` oluşturuldu; temel HTML sayfaları ve sayfalar arası menü bağlantıları kuruldu.
- **2. Hafta:** Kitap listeleri, film uyarlamaları ve yazar biyografileri ilgili sayfalara yerleştirilerek sayfa içi bağlantılarla eşleştirildi.
- **3. Hafta:** Harici `stil.css` bağlandı; `:root` renk değişkenleri tanımlanarak başlık, menü, tablo ve kutu stilleri oluşturuldu.
- **4. Hafta:** `header` ve `nav` için Flexbox düzeni kuruldu; kitap ve yazar bölümleri düzenli katalog kutuları haline getirildi.
- **5. Hafta:** `hakkimizda.html` içeriği ve Öneri/İstek Formu eklendi; `.tablo-kutu` ve `@media (max-width: 600px)` ile mobil uyumlu görünüm sağlandı.

Projemin haftalık ilerlemesini anlattığım videoların bulunduğu drive linki:
https://drive.google.com/drive/folders/1peBvFG_g6StJbEit37X8_hyOYz-dZ8H1?usp=drive_link
