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
