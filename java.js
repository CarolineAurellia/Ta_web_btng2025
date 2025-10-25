// Tombol menu dan elemen menu
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

// Klik tombol = tampil/sembunyikan menu (mobile)
menuBtn.addEventListener("click", () => {
  menu.classList.toggle("hidden");
});