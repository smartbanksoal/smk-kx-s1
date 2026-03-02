const CACHE_NAME = 'kuis-SMK-X-v1';
const urlsToCache = [
 './index.html',
  './icon-512.png',
  './baner-sbs.png',
  
  // Daftar 11 file soal:
  './soal/IND-K5-S2-B5-HOTS.html',
  './soal/KKA-K10-S1-B1-HOTS.html',
  './soal/PNC-K10-S1-B1-HOTS.html',
  './soal/MPLB-K10-S1-B1-HOTS.html',
  './soal/gambar/soal1_diagram_ai.jpg',
  './soal/gambar/soal5_smart_home.jpg',
  './soal/gambar/soal4_abstraksi_peta.jpg',
  './soal/gambar/soal3_flowchart_robot.jpg',
  './soal/gambar/soal2_pola_data.jpg',
  './soal/gambar/sidang_bpupk.jpg',
  './soal/gambar/musyawarah.jpg',
  './soal/gambar/naskah_piagam_jakarta.jpg',
  './soal/gambar/lambang_garuda.jpg',
  './soal/gambar/gotong_royong.jpg',
  './soal/gambar/tata-ruang-terbuka.jpg',
  './soal/gambar/lantai-basah.jpg',
  './soal/gambar/gudang-penuh.jpg',
  './soal/gambar/meja-berantakan.jpg',
  './soal/gambar/jadwal-piket.jpg'
];

// Menyimpan file ke cache saat aplikasi pertama kali dibuka
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// Mengambil file dari cache saat aplikasi berjalan offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response; // Gunakan file dari cache
        }
        return fetch(event.request); // Ambil dari internet jika tidak ada di cache
      })
  );

});
