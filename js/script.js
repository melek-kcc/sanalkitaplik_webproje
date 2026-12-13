console.log("Sanal Kitaplık çalışıyor!");

// Sayfadaki kategori bölümlerini seçiyoruz
const kategoriler = document.querySelectorAll(".kitap-kategori");

// Her kategori için işlem yapıyoruz
kategoriler.forEach(function(kategori) {

    const buton = kategori.querySelector(".kategori-toggle");
    const kitaplar = kategori.querySelector(".kitap-kartlari");

    buton.addEventListener("click", function() {

        if (kitaplar.style.display === "none") {
            kitaplar.style.display = "grid";
            buton.textContent = "Kitapları Gizle";
        } else {
            kitaplar.style.display = "none";
            buton.textContent = "Kitapları Göster";
        }

    });

});


// ÖNERİ VE İSTEK FORMU KONTROLÜ

const form = document.querySelector(".oneri-formu");

if (form) {

    const ad = form.querySelector("#ad");
    const soyad = form.querySelector("#soyad");
    const email = form.querySelector("#email");
    const oneri = form.querySelector("#oneri");

    // Hata mesajı oluşturma
    function hataGoster(eleman, mesaj) {

        let hata = eleman.parentElement.querySelector(".hata-mesaji");

        if (!hata) {
            hata = document.createElement("span");
            hata.className = "hata-mesaji";
            eleman.insertAdjacentElement("afterend", hata);
        }

        hata.textContent = mesaj;
    }

    // Hata mesajını temizleme
    function hataTemizle(eleman) {
        const hata = eleman.parentElement.querySelector(".hata-mesaji");

        if (hata) {
            hata.remove();
        }
    }

    // Form gönderildiğinde çalışır
    form.addEventListener("submit", function(event) {

        event.preventDefault();

        let formGecerli = true;

        const alanlar = [ad, soyad, email, oneri];

        // Önceki hata mesajlarını temizle
        alanlar.forEach(function(alan) {
            hataTemizle(alan);
        });

        // Ad kontrolü
        if (ad.value.trim() === "") {
            hataGoster(ad, "Ad alanı boş bırakılamaz.");
            formGecerli = false;
        }

        // Soyad kontrolü
        if (soyad.value.trim() === "") {
            hataGoster(soyad, "Soyad alanı boş bırakılamaz.");
            formGecerli = false;
        }

        // E-posta kontrolü
        const emailDeseni = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email.value.trim() === "") {
            hataGoster(email, "E-posta alanı boş bırakılamaz.");
            formGecerli = false;
        } else if (!emailDeseni.test(email.value.trim())) {
            hataGoster(email, "Geçerli bir e-posta adresi giriniz.");
            formGecerli = false;
        }

        // Öneri alanı kontrolü
        if (oneri.value.trim() === "") {
            hataGoster(oneri, "Öneri alanı boş bırakılamaz.");
            formGecerli = false;
        }

        // Sonuç
        let sonuc = form.querySelector(".basari-mesaji");

        if (!sonuc) {
            sonuc = document.createElement("p");
            sonuc.className = "basari-mesaji";
            form.appendChild(sonuc);
        }

        if (formGecerli) {
            sonuc.textContent = "Formunuz gönderildi. Teşekkür ederiz!";
            sonuc.style.display = "block";

        form.submit();
        } else {
            sonuc.textContent = "";
            sonuc.style.display = "none";
        }

    });

}
