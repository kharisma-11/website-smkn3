"use client";

import { useState } from "react";

/* =========================
   DATA GALERI
========================= */
const galleryPages = [
  [
    { id: 1, category: "acara", title: "Upacara Bendera", description: "Upacara bendera rutin setiap Senin pagi" },
    { id: 2, category: "acara", title: "Perpisahan Kelas 12", description: "Acara perpisahan siswa kelas 12" },
    { id: 3, category: "fasilitas", title: "Laboratorium Komputer", description: "Fasilitas laboratorium komputer terbaru" },
    { id: 4, category: "prestasi", title: "Juara Olimpiade", description: "Siswa meraih juara olimpiade nasional" },
    { id: 5, category: "kegiatan", title: "Kegiatan Pramuka", description: "Kegiatan ekstrakurikuler pramuka" },
    { id: 6, category: "fasilitas", title: "Perpustakaan Sekolah", description: "Perpustakaan dengan koleksi lengkap" },
  ],
  [
    { id: 7, category: "acara", title: "Pentas Seni", description: "Pentas seni tahunan sekolah" },
    { id: 8, category: "kegiatan", title: "Belajar di Lapangan", description: "Proses belajar mengajar di luar kelas" },
    { id: 9, category: "fasilitas", title: "Laboratorium IPA", description: "Fasilitas laboratorium IPA" },
    { id: 10, category: "prestasi", title: "Kejuaraan Basket", description: "Tim basket sekolah meraih juara" },
    { id: 11, category: "kegiatan", title: "Diskusi Kelompok", description: "Siswa berdiskusi dalam kelompok belajar" },
    { id: 12, category: "acara", title: "Seminar Pendidikan", description: "Seminar tentang pendidikan karakter" },
  ],
  [
    { id: 13, category: "fasilitas", title: "Lapangan Olahraga", description: "Lapangan olahraga multifungsi" },
    { id: 14, category: "prestasi", title: "Lomba Debat", description: "Siswa juara lomba debat bahasa Inggris" },
    { id: 15, category: "kegiatan", title: "Kerja Bakti", description: "Kegiatan membersihkan lingkungan sekolah" },
    { id: 16, category: "acara", title: "Class Meeting", description: "Acara pertandingan antar kelas" },
    { id: 17, category: "fasilitas", title: "Mushola Sekolah", description: "Tempat ibadah yang nyaman" },
    { id: 18, category: "prestasi", title: "Pameran Karya", description: "Pameran karya siswa yang inovatif" },
  ],
];

export default function GaleriPage() {
  const [page, setPage] = useState(0);

  return (
    <div className="min-h-screen bg-white">

      {/* ================= HERO (TIDAK DIUBAH) ================= */}
 <section className="relative min-h-[60vh] sm:min-h-[70vh] md:min-h-[80vh] lg:min-h-[100vh] bg-cover bg-center" style={{ backgroundImage: 'url(/images/gambar.jpg)' }}>
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/90 via-red-600/60 to-transparent" />
        
        {/* TAMBAHKAN PADDING TOP UNTUK MOBILE */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 min-h-[60vh] sm:min-h-[70vh] md:min-h-[80vh] flex items-center justify-center pt-24 sm:pt-16 md:pt-20 lg:pt-70">
          <div className="text-white max-w-4xl text-center px-4">
            <h1 className="font-extrabold leading-tight text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-4 sm:mb-5 md:mb-6">
              Galeri Sekolah
            </h1>
            {/* Deskripsi */}
            <p className="text-white/90 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed max-w-full sm:max-w-2xl md:max-w-3xl mx-auto mb-6 sm:mb-8 md:mb-10">
              Dokumentasi lengkap kegiatan, fasilitas, dan prestasi SMK Negeri 3 Blitar. 
              Lihat momen-momen berharga yang membentuk generasi unggul siap menghadapi masa depan.
            </p>
          </div>
        </div>
      </section>

      {/* ================= MAIN CONTENT ================= */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-16">

        {/* ========== HALAMAN 1 (LAYOUT COURSE STYLE) ========== */}
        {page === 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {/* ROW 1 - 2 CARD BESAR */}
            <div className="sm:col-span-2 lg:col-span-2">
              <GalleryItem image={galleryPages[0][0]} height="h-[280px] lg:h-[320px]" />
            </div>
            <div className="sm:col-span-2 lg:col-span-2">
              <GalleryItem image={galleryPages[0][1]} height="h-[280px] lg:h-[320px]" />
            </div>

            {/* ROW 2 - 4 CARD KECIL */}
            {galleryPages[0].slice(2, 6).map((item) => (
              <GalleryItem
                key={item.id}
                image={item}
                height="h-[180px] lg:h-[200px]"
              />
            ))}
          </div>
        )}

        {/* ========== HALAMAN 2 & 3 (TETAP) ========== */}
        {page > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {galleryPages[page].map((item) => (
              <GalleryItem key={item.id} image={item} height="h-[240px]" />
            ))}
          </div>
        )}

        {/* ================= PAGINATION ================= */}
        <div className="flex justify-center gap-2 mt-12">
          {galleryPages.map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`w-10 h-2 rounded-full transition-all ${
                page === i ? "bg-red-600" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

/* =========================
   KOMPONEN GAMBAR
========================= */
function GalleryItem({ image, height }: { image: any; height: string }) {
  return (
    <div className="relative overflow-hidden rounded-lg bg-gray-100 hover:shadow-lg transition">
      <div className={`relative ${height}`}>
        <img
          src="/images/ks.jpg"
          alt={image.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent p-4 flex flex-col justify-end">
          <h3 className="text-white font-semibold text-sm sm:text-base">{image.title}</h3>
          <p className="text-white/80 text-xs sm:text-sm line-clamp-2">
            {image.description}
          </p>
        </div>
      </div>
    </div>
  );
}
