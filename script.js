// ===== 1. Menu hamburger (untuk HP) =====
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Tutup menu otomatis setelah salah satu link diklik
navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// ===== 2. Validasi formulir kontak =====
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

// Menampilkan atau menghapus pesan error pada satu kolom
function setError(inputId, message) {
  const input = document.getElementById(inputId);
  const errorText = document.getElementById(inputId + "Error");
  errorText.textContent = message;
  input.parentElement.classList.toggle("invalid", message !== "");
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // cegah halaman reload

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  let valid = true;

  // Cek nama
  if (name === "") {
    setError("name", "Nama wajib diisi.");
    valid = false;
  } else {
    setError("name", "");
  }

  // Cek email (harus ada @ dan titik)
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    setError("email", "Masukkan alamat email yang valid.");
    valid = false;
  } else {
    setError("email", "");
  }

  // Cek pesan
  if (message.length < 10) {
    setError("message", "Pesan minimal 10 karakter.");
    valid = false;
  } else {
    setError("message", "");
  }

  if (valid) {
    // Catatan: di sini belum ada server, jadi pesan hanya ditampilkan sebagai konfirmasi
    status.textContent = "Terima kasih, " + name + "! Pesan Anda sudah terkirim.";
    form.reset();
  } else {
    status.textContent = "";
  }
});

// ===== 3. Tahun otomatis di footer =====
document.getElementById("year").textContent = new Date().getFullYear();
