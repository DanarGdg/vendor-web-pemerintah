const gambar = {
  openTrip: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Kawah_Ijen_crater_lake.jpg/960px-Kawah_Ijen_crater_lake.jpg",
  privateTrip: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Kawah-Ijen_Indonesia_Acidious-Lake-at_the-floor-of-the-crater-01.jpg/1280px-Kawah-Ijen_Indonesia_Acidious-Lake-at_the-floor-of-the-crater-01.jpg",
  blueFire: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Blue_fire_of_Ijen%2C_Kawah_Ijen%2C_Java%2C_Indonesia%2C_20220821_0432_9581.jpg/1280px-Blue_fire_of_Ijen%2C_Kawah_Ijen%2C_Java%2C_Indonesia%2C_20220821_0432_9581.jpg",
  ijenBaluran: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Baluran_National_Park%2C_Banyuwangi_June_2018.jpg/1280px-Baluran_National_Park%2C_Banyuwangi_June_2018.jpg"
};

const paketWisata = [
  {
    id: "P001",
    nama: "Open Trip Kawah Ijen Blue Fire",
    durasi: "1 Hari / 1 Malam",
    harga: 425000,
    gambar: gambar.openTrip,
    deskripsi: "Paket gabungan untuk menikmati pendakian malam, blue fire, sunrise, dan danau Kawah Ijen.",
    fasilitas: ["Transport lokal", "Guide", "Tiket masuk", "Masker gas", "Dokumentasi"]
  },
  {
    id: "P002",
    nama: "Private Trip Kawah Ijen",
    durasi: "1 Hari / 1 Malam",
    harga: 549000,
    gambar: gambar.privateTrip,
    deskripsi: "Paket pribadi untuk pasangan, keluarga, atau rombongan kecil dengan jadwal lebih fleksibel.",
    fasilitas: ["Transport private", "Guide lokal", "Tiket masuk", "Masker gas", "Penjemputan"]
  },
  {
    id: "P003",
    nama: "Kawah Ijen + Baluran",
    durasi: "1 Hari / 1 Malam",
    harga: 750000,
    gambar: gambar.ijenBaluran,
    deskripsi: "Paket gabungan Kawah Ijen, Taman Nasional Baluran, dan Pantai Bama untuk wisata alam lengkap.",
    fasilitas: ["Transport", "Guide", "Tiket wisata", "Dokumentasi", "Kunjungan Baluran"]
  }
];

const hargaLayanan = {
  penginapan: 1000000,
  transportasi: 1200000,
  makanan: 500000
};

const labelLayanan = {
  penginapan: "Penginapan",
  transportasi: "Transportasi",
  makanan: "Makanan"
};

const form = document.getElementById("formPemesanan");
const daftarPaket = document.getElementById("daftarPaket");
const pilihanPaket = document.getElementById("pilihanPaket");
const namaPemesan = document.getElementById("namaPemesan");
const nomorHp = document.getElementById("nomorHp");
const waktuPerjalanan = document.getElementById("waktuPerjalanan");
const jumlahPeserta = document.getElementById("jumlahPeserta");
const hargaPaket = document.getElementById("hargaPaket");
const jumlahTagihan = document.getElementById("jumlahTagihan");
const resumeSection = document.getElementById("resumeSection");
const resumePemesanan = document.getElementById("resumePemesanan");
const btnBatal = document.getElementById("btnBatal");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(angka || 0);
}

function tampilkanPaketWisata() {
  daftarPaket.innerHTML = "";

  paketWisata.forEach((paket) => {
    const fasilitasHTML = paket.fasilitas.map((item) => `<span>${item}</span>`).join("");

    daftarPaket.innerHTML += `
      <article class="package-card">
        <img src="${paket.gambar}" alt="${paket.nama}">
        <div class="package-body">
          <h3>${paket.nama}</h3>
          <p>${paket.deskripsi}</p>
          <div class="package-meta">
            <div>
              <span>Durasi</span>
              <strong>${paket.durasi}</strong>
            </div>
            <div>
              <span>Mulai dari</span>
              <strong>${formatRupiah(paket.harga)}</strong>
            </div>
          </div>
          <div class="facility-list">${fasilitasHTML}</div>
        </div>
      </article>
    `;
  });
}

function isiPilihanPaket() {
  paketWisata.forEach((paket) => {
    const option = document.createElement("option");
    option.value = paket.id;
    option.textContent = `${paket.nama} - ${formatRupiah(paket.harga)}`;
    pilihanPaket.appendChild(option);
  });
}

function ambilLayananDipilih() {
  return Array.from(document.querySelectorAll('input[name="layanan"]:checked')).map((checkbox) => checkbox.value);
}

function hitungHargaPaket() {
  const layananDipilih = ambilLayananDipilih();
  return layananDipilih.reduce((total, layanan) => total + hargaLayanan[layanan], 0);
}

function hitungTotalTagihan() {
  const lama = Number(waktuPerjalanan.value);
  const peserta = Number(jumlahPeserta.value);
  const harga = hitungHargaPaket();

  if (!lama || !peserta || harga === 0) {
    return 0;
  }

  return lama * peserta * harga;
}

function updateHarga() {
  const harga = hitungHargaPaket();
  const total = hitungTotalTagihan();

  hargaPaket.value = harga ? formatRupiah(harga) : "";
  jumlahTagihan.value = total ? formatRupiah(total) : "";
}

function setError(id, pesan) {
  document.getElementById(id).textContent = pesan;
}

function bersihkanError() {
  setError("errorNama", "");
  setError("errorHp", "");
  setError("errorPaket", "");
  setError("errorWaktu", "");
  setError("errorPeserta", "");
  setError("errorLayanan", "");
}

function validasiForm() {
  bersihkanError();
  let valid = true;
  const layananDipilih = ambilLayananDipilih();

  if (namaPemesan.value.trim() === "") {
    setError("errorNama", "Nama pemesan wajib diisi.");
    valid = false;
  }

  if (nomorHp.value.trim() === "") {
    setError("errorHp", "Nomor HP wajib diisi.");
    valid = false;
  } else if (!/^08[0-9]{8,13}$/.test(nomorHp.value.trim())) {
    setError("errorHp", "Nomor HP harus diawali 08 dan berisi 10-15 digit.");
    valid = false;
  }

  if (pilihanPaket.value === "") {
    setError("errorPaket", "Pilih salah satu paket wisata.");
    valid = false;
  }

  if (waktuPerjalanan.value === "" || Number(waktuPerjalanan.value) <= 0) {
    setError("errorWaktu", "Waktu perjalanan minimal 1 hari.");
    valid = false;
  }

  if (jumlahPeserta.value === "" || Number(jumlahPeserta.value) <= 0) {
    setError("errorPeserta", "Jumlah peserta minimal 1 orang.");
    valid = false;
  }

  if (layananDipilih.length === 0) {
    setError("errorLayanan", "Pilih minimal satu layanan paket.");
    valid = false;
  }

  return valid;
}

function tampilkanResume(data) {
  resumeSection.hidden = false;
  resumePemesanan.innerHTML = `
    <h2>Resume Pemesanan</h2>
    <div class="resume-table">
      <div class="resume-row"><span>Nama Pemesan</span><strong>${data.nama}</strong></div>
      <div class="resume-row"><span>Nomor HP</span><strong>${data.hp}</strong></div>
      <div class="resume-row"><span>Paket Wisata</span><strong>${data.paketNama}</strong></div>
      <div class="resume-row"><span>Waktu Perjalanan</span><strong>${data.waktu} Hari</strong></div>
      <div class="resume-row"><span>Jumlah Peserta</span><strong>${data.peserta} Orang</strong></div>
      <div class="resume-row"><span>Layanan Dipilih</span><strong>${data.layanan.join(", ")}</strong></div>
      <div class="resume-row"><span>Harga Paket</span><strong>${formatRupiah(data.hargaPaket)}</strong></div>
    </div>
    <div class="resume-total">
      <span>Total Tagihan</span>
      <strong>${formatRupiah(data.totalTagihan)}</strong>
    </div>
  `;

  resumeSection.scrollIntoView({ behavior: "smooth" });
}

function resetForm() {
  form.reset();
  hargaPaket.value = "";
  jumlahTagihan.value = "";
  bersihkanError();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!validasiForm()) {
    alert("Form belum lengkap. Silakan periksa kembali data pemesanan.");
    return;
  }

  const paketTerpilih = paketWisata.find((paket) => paket.id === pilihanPaket.value);
  const layananDipilih = ambilLayananDipilih();
  const harga = hitungHargaPaket();
  const total = hitungTotalTagihan();

  const dataPemesanan = {
    nama: namaPemesan.value.trim(),
    hp: nomorHp.value.trim(),
    paketId: paketTerpilih.id,
    paketNama: paketTerpilih.nama,
    waktu: Number(waktuPerjalanan.value),
    peserta: Number(jumlahPeserta.value),
    layanan: layananDipilih.map((layanan) => labelLayanan[layanan]),
    hargaPaket: harga,
    totalTagihan: total,
    tanggalPesan: new Date().toISOString()
  };

  localStorage.setItem("dataPemesananIjen", JSON.stringify(dataPemesanan));
  tampilkanResume(dataPemesanan);

  const pesanLagi = confirm("Pemesanan berhasil disimpan. Apakah ingin pesan lagi?");
  if (pesanLagi) {
    resetForm();
    resumeSection.hidden = true;
  }
});

btnBatal.addEventListener("click", () => {
  resetForm();
  resumeSection.hidden = true;
});

form.addEventListener("input", updateHarga);
form.addEventListener("change", updateHarga);

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("active");
});

tampilkanPaketWisata();
isiPilihanPaket();
updateHarga();
