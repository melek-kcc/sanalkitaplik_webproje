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

// FAVORİ LİSTESİ İŞLEMLERİ

// LocalStorage'dan favorileri al
function favorileriGetir() {
    return JSON.parse(localStorage.getItem("favoriler")) || [];
}

// Favorileri LocalStorage'a kaydet
function favorileriKaydet(favoriler) {
    localStorage.setItem("favoriler", JSON.stringify(favoriler));
}

// Favoriye kitap ekleme
const favoriButonlari = document.querySelectorAll(".favori-ekle");

favoriButonlari.forEach(function(buton) {
    buton.addEventListener("click", function() {
        const kitapAdi = buton.dataset.kitap;
        const kitapYazari = buton.dataset.yazar;
        let favoriler = favorileriGetir();

        const zatenVar = favoriler.some(function(kitap) {
            return kitap.ad.toLowerCase() === kitapAdi.toLowerCase();
        });

        if (zatenVar) {
            alert("Bu kitap zaten favorilerinde!");
        } else {
            favoriler.push({
                ad: kitapAdi,
                yazar: kitapYazari || "Belirtilmedi"
        });

            favorileriKaydet(favoriler);
            alert("Kitap favorilerine eklendi!");
        }
    });
});

// Kullanıcının kendi kitabını eklemesi
const yeniKitapButonu = document.querySelector("#yeni-kitap-ekle");

if (yeniKitapButonu) {
    yeniKitapButonu.addEventListener("click", function() {
        const kitapAdi = document.querySelector("#yeni-kitap-adi").value.trim();
        const kitapYazari = document.querySelector("#yeni-kitap-yazari").value.trim();

        if (kitapAdi === "" || kitapYazari === "") {
            alert("Lütfen kitap ve yazar adını giriniz.");
            return;
        }

        let favoriler = favorileriGetir();

        const zatenVar = favoriler.some(function(kitap) {
            return kitap.ad.toLowerCase() === kitapAdi.toLowerCase();
        });

        if (zatenVar) {
            alert("Bu kitap zaten favorilerinde!");
            return;
        }

        favoriler.push({
            ad: kitapAdi,
            yazar: kitapYazari
        });

        favorileriKaydet(favoriler);

        document.querySelector("#yeni-kitap-adi").value = "";
        document.querySelector("#yeni-kitap-yazari").value = "";

        favorileriGoster();
    });
}

// Favori listesini ekranda gösterme
const favoriListesi = document.querySelector("#favori-listesi");

function favorileriGoster() {
    if (!favoriListesi) return;

    const favoriler = favorileriGetir();
    favoriListesi.innerHTML = "";

    if (favoriler.length === 0) {
        favoriListesi.textContent = "Henüz favorilerine kitap eklemedin.";
        return;
    }

    favoriler.forEach(function(kitap, index) {
        const kitapKarti = document.createElement("div");
        kitapKarti.className = "favori-kitap-karti";

        const kitapBaslik = document.createElement("h3");
        kitapBaslik.textContent = kitap.ad;

        const kitapYazari = document.createElement("p");
        kitapYazari.textContent = "Yazar: " + kitap.yazar;

        const silButonu = document.createElement("button");
        silButonu.textContent = "Listeden Sil";
        silButonu.className = "favori-sil";

        silButonu.addEventListener("click", function() {
            let guncelFavoriler = favorileriGetir();

            guncelFavoriler.splice(index, 1);

            favorileriKaydet(guncelFavoriler);
            favorileriGoster();
        });

        kitapKarti.appendChild(kitapBaslik);
        kitapKarti.appendChild(kitapYazari);
        kitapKarti.appendChild(silButonu);

        favoriListesi.appendChild(kitapKarti);
    });
}

favorileriGoster();