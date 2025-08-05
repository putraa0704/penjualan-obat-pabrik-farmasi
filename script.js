const menu = document.getElementById('menu-label');
const sidebar = document.getElementsByClassName('sidebar')[0];
const cardcontainer = document.getElementsByClassName('card-container')[0];
const main_content = document.getElementsByClassName('main-content')[0];

menu.addEventListener('click',function(){
    sidebar.classList.toggle('small');
    cardcontainer.classList.toggle('small');
    main_content.classList.toggle('small');
})
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active-page');
    });

    const page = document.getElementById(pageId);
    page.classList.add('active-page');
}

document.addEventListener("DOMContentLoaded", function () {
    const images = [
        "assets/produk1.jpeg", // Ganti dengan nama gambar pertama
        "assets/produk2.jpeg", // Ganti dengan nama gambar kedua
        "assets/produk3.jpeg",  // Ganti dengan nama gambar ketiga, dan seterusnya
    ];

    let currentIndex = 0;
    let timeout;

    function changeBackgroundImage() {
        document.querySelector(".section1").style.backgroundImage = `url(${images[currentIndex]})`;
        currentIndex = (currentIndex + 1) % images.length;

        // Set timeout untuk mengganti gambar latar belakang setelah beberapa detik (misalnya, 5 detik)
        timeout = setTimeout(changeBackgroundImage, 5000); // Ubah angka ini sesuai dengan kebutuhan Anda
    }

    // Panggil fungsi pertama kali
    changeBackgroundImage();

    // Hentikan timeout saat dokumen di-unload
    window.addEventListener("unload", function () {
        clearTimeout(timeout);
    });
});

const slides = document.querySelectorAll('.product-card');
const prevBtn = document.getElementById('prev-button');
const nextBtn = document.getElementById('next-button');
let startIndex = 0;

function showSlides() {
    slides.forEach((slide, i) => {
        if (i >= startIndex && i < startIndex + 2) {
            slide.classList.add('active');
        } else {
            slide.classList.remove('active');
        }
    });
}

function prevSlides() {
    startIndex = (startIndex - 2 + slides.length) % slides.length;
    showSlides();
}

function nextSlides() {
    startIndex = (startIndex + 2) % slides.length;
    showSlides();
}

prevBtn.addEventListener('click', prevSlides);
nextBtn.addEventListener('click', nextSlides);

// Tampilkan dua slide pertama saat halaman dimuat
showSlides();






var items = document.querySelectorAll("li");

function isItemInView(item){
  var rect = item.getBoundingClientRect();
  return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

function callbackFunc() {
    for (var i = 0; i < items.length; i++) {
      if (isItemInView(items[i])) {
        items[i].classList.add("show");
      }
    }
  }

  // listen for events
  window.addEventListener("load", callbackFunc);
  window.addEventListener("resize", callbackFunc);
  window.addEventListener("scroll", callbackFunc);
  
  function showConfirmation() {
    var confirmation = confirm('Apakah kamu yakin ingin mengirim pesan?');

    if (confirmation) {
        alert('Pesan berhasil dikirim!');
        return true; // Formulir akan dikirim
    } else {
        return false; // Formulir tidak akan dikirim
    }
}
// Fungsi atau tindakan yang ingin dilakukan oleh admin
function adminFunction() {
    var adminMessage = document.getElementById("adminMessage");
    adminMessage.style.display = "block";

    // Mengarahkan ke file admin.html
    window.location.href = "admin.php";
}

// Menambahkan event listener untuk tombol shortcut (Ctrl + Alt + A)
document.addEventListener("keydown", function(event) {
    if (event.ctrlKey && event.altKey && event.key === "a") {
        adminFunction();
    }
});

// Menyembunyikan pesan admin setelah beberapa detik (opsional)
setTimeout(function() {
    var adminMessage = document.getElementById("adminMessage");
    adminMessage.style.display = "none";
}, 3000);
$(".hover").mouseleave(
    function() {
      $(this).removeClass("hover");
    }
  );