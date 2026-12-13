Bu proje Sanal Kitaplık web sitesidir. Projeyi çalıştırmak için Visual Studio Code üzerinde açıp Live Server eklentisiyle `index.html` dosyasını tarayıcınızda başlatabilirsiniz.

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
├── hakkimizda.html     # Hakkımızda ve Öneri/İstek Formu
├── css/
│   └── stil.css        # Renk paleti, Flexbox/Grid düzeni ve medya sorguları
├── js/
│   └── script.js       # Kategori etkileşimleri ve form kontrol işlemleri
├── image/              # Logo, ikonlar, kitap ve yazar görselleri
└── README.md           # Proje dokümantasyonu
```

---

## Kullanılan Teknolojiler

- **HTML5:** Web sayfalarının yapısını ve içeriklerini oluşturmak için kullanıldı.
- **CSS3:** Sayfa tasarımı, renk düzeni, Flexbox, Grid ve mobil uyumluluk için kullanıldı.
- **JavaScript:** Kullanıcı etkileşimleri, DOM manipülasyonu ve form doğrulama işlemleri için kullanıldı.
- **Google Forms:** Öneri ve İstek Formu üzerinden gönderilen cevapların kaydedilmesi için kullanıldı.

---

## Haftalık Gelişim Süreci

- **1. Hafta:** GitHub deposu ve `README.md` oluşturuldu. Temel HTML sayfaları ve sayfalar arası menü bağlantıları kuruldu.

- **2. Hafta:** Kitap listeleri, film uyarlamaları ve yazar biyografileri ilgili sayfalara yerleştirilerek sayfa içi bağlantılarla eşleştirildi.

- **3. Hafta:** Harici `stil.css` dosyası projeye bağlandı. `:root` renk değişkenleri tanımlanarak başlık, menü, tablo ve kutu stilleri oluşturuldu.

- **4. Hafta:** `header` ve `nav` bölümleri için Flexbox düzeni kuruldu. Kitap ve yazar bölümleri düzenli katalog kutuları hâline getirildi.

- **5. Hafta:** `hakkimizda.html` sayfasının içeriği ve Öneri/İstek Formu eklendi. `.tablo-kutu` ve `@media (max-width: 600px)` kullanılarak mobil uyumlu görünüm sağlandı.

- **6. Hafta:** JavaScript kodları projeye dahil edildi. `script.js` dosyası oluşturularak kitap kategorilerinin butonlarla açılıp kapatılması sağlandı. `addEventListener` ile tıklama olayları, DOM manipülasyonu ile sayfa içeriğinde dinamik değişiklikler gerçekleştirildi.

- **7. Hafta:** Öneri ve İstek Formu için JavaScript ile doğrulama işlemleri eklendi. Boş alan ve geçersiz e-posta girişlerinde dinamik hata mesajları gösterilmesi sağlandı. Google Forms bağlantısı kurularak form cevaplarının kaydedilmesi sağlandı. Ayrıca Kaydet butonunun CSS tasarımı düzenlendi.

---

## Proje Özellikleri

- Çok sayfalı web sitesi yapısı.
- Kitap kategorilerine göre düzenlenmiş içerikler.
- Yazar biyografileri ve kitap tanıtımları.
- Sinema uyarlamalarına ait bilgiler.
- Kullanıcıların öneri ve isteklerini iletebildiği form.
- JavaScript ile etkileşimli kategori açma ve kapatma.
- Form alanlarında JavaScript ile doğrulama ve dinamik hata mesajları.
- Google Forms aracılığıyla form cevaplarının kaydedilmesi.
- CSS Flexbox ve Grid ile düzenlenmiş sayfa tasarımı.
- Medya sorguları ile mobil uyumlu görünüm.

Projemin haftalık ilerlemesini anlattığım videoların bulunduğu drive linki:
https://drive.google.com/drive/folders/1peBvFG_g6StJbEit37X8_hyOYz-dZ8H1?usp=drive_link
