'use client';
import CircularGallery from '../components/CircularGallery';
import { useState, useEffect, useRef } from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

// Data program keahlian
const programs = [
  {
    id: 1,
  name: "Hospitality Perhotelan",
    description: "Mempelajari manajemen hotel, pelayanan tamu, dan operasional pariwisata berstandar.",
    img: "/images/ks.jpg",
    icon: "🏨",
    color: "from-emerald-500 to-teal-500",
    duration: "3 Tahun",
    students: "110+ Siswa"
  },
  {
    id: 2,
    name: "Teknik Komputer Jaringan",
    description: "Mempelajari jaringan komputer, keamanan sistem, dan administrasi server yang profesional.",
    img: "/images/ks.jpg",
    icon: "💻",
    color: "from-blue-500 to-cyan-500",
    duration: "3 Tahun",
    students: "150+ Siswa"
  },
  {
    id: 3,
    name: "Tata Boga Kuliner",
    description: "Menguasai teknik memasak, patiseri, dan manajemen dapur restoran yang berkualitas.",
    img: "/images/ks.jpg", 
    icon: "🍳",
    color: "from-orange-500 to-red-500",
    duration: "3 Tahun",
    students: "100+ Siswa"
  },
  {
    id: 4,
    name: "Tata Busana Fashion",
    description: "Belajar desain fashion modern, teknik menjahit profesional, dan produksi busana yang kreatif.",
    img: "/images/ks.jpg",
    icon: "👗",
    color: "from-pink-500 to-rose-500",
    duration: "3 Tahun",
    students: "80+ Siswa"
  },
  {
    id: 5,
    name: "Tata Kecantikan Rambut",
    description: "Menguasai perawatan kecantikan, tata rias, dan manajemen salon yang profesional.",
    img: "/images/ks.jpg",
    icon: "💄",
    color: "from-rose-500 to-pink-500",
    duration: "3 Tahun",
    students: "90+ Siswa"
  },
  {
    id: 6,
    name: "Desain Komunikasi Visual",
    description: "Mengembangkan desain grafis, animasi, dan multimedia untuk industri kreatif yang modern.",
    img: "/images/ks.jpg",
    icon: "🎨",
    color: "from-purple-500 to-pink-500",
    duration: "3 Tahun",
    students: "120+ Siswa"
  }
];

export default function LandingPage() {
  return (
    <div className="font-sans overflow-x-hidden">
      <Hero />
      <SambutanKS />
      <ProgramKeahlian />
      <Statistik />
      <CircularGallerySection />
    </div>
  );
}

// Hero Section - Responsif
function Hero() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section
        className="relative min-h-[100vh] sm:min-h-[110vh] bg-cover bg-center"
        style={{ backgroundImage: "url(/images/gambar.jpg)" }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/90 via-red-600/60 to-transparent" />

        {/* CONTENT */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 min-h-[100vh] sm:min-h-[110vh] flex flex-col justify-center">
          <div className="text-white max-w-full md:max-w-4xl px-4 sm:px-0">
            <span className="inline-block mb-4 text-xs sm:text-sm uppercase tracking-widest text-white/80">
              Official Website
            </span>

            <h1 className="font-extrabold leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6">
              SMK NEGERI 3 <br /> Blitar
            </h1>

            <div className="w-12 h-0.5 bg-white my-4" />

            <p className="text-sm sm:text-base md:text-lg text-white/90 leading-relaxed mt-6 mb-10 max-w-2xl">
              Sekolah Menengah Kejuruan yang berkomitmen mencetak lulusan
              berkarakter, kompeten, berdaya saing tinggi, serta siap menghadapi
              tantangan dunia kerja, industri, dan pendidikan.
            </p>

            {/* ================= CTA (2 BUTTON) ================= */}
            <div className="flex flex-wrap gap-4">
           <a
  href="#ppdb"
  className="
    inline-flex items-center justify-center
    px-8 py-3.5
    bg-white !text-red-600
    font-semibold text-sm sm:text-base
    rounded-md
    border-2 border-red-600
    w-full sm:w-auto
  "
>
  Daftar PPDB Online
</a>


            </div>
          </div>
        </div>

        {/* ================= SCROLL INDICATOR ================= */}
        <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <a
            href="#tentang"
            className="flex flex-col items-center text-white text-xs sm:text-sm tracking-wide no-underline hover:text-white/80 transition-colors"
          >
            <span className="text-white font-medium">
              Jelajahi Lebih Lanjut
            </span>
            <span className="text-white text-lg sm:text-xl mt-1">↓</span>
          </a>
        </div>
      </section>
    </>
  );
}


// Sambutan Kepala Sekolah - Responsif
function SambutanKS() {
  return (
    <section className="bg-white pt-1 sm:py-6 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-5 lg:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ================= LEFT : GAMBAR ================= */}
          <div className="relative">
            <div className="relative mx-auto sm:mx-0 flex items-start">

              {/* Gambar KIRI (BESAR) */}
              <div className="relative z-10">
                <div
                  className="
                    relative w-[18rem] sm:w-[20rem] lg:w-[24rem]
                    h-[22rem] sm:h-[25rem] lg:h-[30rem]
                    rounded-xl overflow-hidden shadow-lg
                  "
                >
                  <Image
                    src="/images/ks.jpg"
                    alt="Kepala Sekolah SMKN 3 Blitar"
                    width={400}
                    height={500}
                    className="w-full h-full object-cover"
                    priority
                  />
                </div>
              </div>

              {/* Gambar KANAN (KECIL, TURUN) */}
              <div className="relative hidden sm:block -ml-16 lg:-ml-24 mt-48 z-20">

                {/* CARD PUTIH (BAYANGAN KIRI & ATAS) */}
                <div
                  className="
                    absolute
                    -left-4
                    -top-4
                    w-full
                    h-full
                    bg-white
                    rounded-xl
                    shadow-md
                    z-0
                  "
                />

                {/* GAMBAR KECIL */}
                <div
                  className="
                    relative w-[11rem] sm:w-[12rem] lg:w-[14rem]
                    h-[16rem] sm:h-[18rem] lg:h-[20rem]
                    rounded-xl
                    overflow-hidden
                    shadow-md
                    z-10
                  "
                >
                  <Image
                    src="/images/ks.jpg"
                    alt="Kepala Sekolah SMKN 3 Blitar"
                    width={320}
                    height={420}
                    className="w-full h-full object-cover"
                  />
                </div>

              </div>
            </div>
          </div>

          {/* ================= RIGHT : CONTENT ================= */}
          <div className="py-4 sm:py-2 lg:pl-4">
            <div className="mb-4 sm:mb-6">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 leading-tight">
                Sambutan Kepala Sekolah
                <br />
                <span className="text-[#b91c1c]">SMKN 3 Blitar</span>
              </h2>
            </div>

            <div className="mb-6 sm:mb-8">
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-4 sm:mb-5">
                Dengan penuh rasa syukur, saya menyambut Anda di{" "}
                <strong className="text-gray-800">SMKN 3 Blitar</strong>.
                Sebagai sekolah kejuruan unggulan, kami berkomitmen membekali
                siswa dengan keterampilan teknis, soft skills, dan karakter
                yang kuat.
              </p>

              <p className="text-gray-600 text-base sm:text-lg leading-relaxed pl-4 sm:pl-5 border-l-4 border-[#b91c1c] italic">
                Kami percaya setiap anak memiliki potensi luar biasa.
                Tugas kami adalah mengasah potensi tersebut menjadi kompetensi
                yang siap menghadapi tantangan global.
              </p>
            </div>

            <div className="pt-4 sm:pt-5 border-t border-gray-200">
              <div className="flex items-center gap-2 sm:gap-3 mb-1">
                <div className="w-1 h-5 sm:h-6 bg-[#b91c1c]" />
                <div className="text-base sm:text-lg font-bold text-gray-900">
                  Dr. H. Ahmad Syaifudin, M.Pd.
                </div>
              </div>
              <div className="text-gray-500 text-xs sm:text-sm pl-4 sm:pl-5">
                Kepala Sekolah SMKN 3 Blitar
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}


// Program Keahlian Section - Responsif
function ProgramKeahlian() {
  const ITEMS_PER_PAGE_DESKTOP = 3;
  const ITEMS_PER_PAGE_TABLET = 2;
  const ITEMS_PER_PAGE_MOBILE = 1;
  
  const [activeIndex, setActiveIndex] = useState(0);
  const [pageIndex, setPageIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const [isHovering, setIsHovering] = useState<number | null>(null);

  // Update items per page based on screen size
  useEffect(() => {
    const updateItemsPerPage = () => {
      if (window.innerWidth >= 1024) {
        setItemsPerPage(ITEMS_PER_PAGE_DESKTOP);
      } else if (window.innerWidth >= 641) {
        setItemsPerPage(ITEMS_PER_PAGE_TABLET);
      } else {
        setItemsPerPage(ITEMS_PER_PAGE_MOBILE);
      }
    };

    updateItemsPerPage();
    window.addEventListener('resize', updateItemsPerPage);
    return () => window.removeEventListener('resize', updateItemsPerPage);
  }, []);

  const startIndex = pageIndex * itemsPerPage;
  const visiblePrograms = programs.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const prevPage = () => {
    const newIndex = activeIndex - 1 >= 0 ? activeIndex - 1 : programs.length - 1;
    setActiveIndex(newIndex);
    setPageIndex(Math.floor(newIndex / itemsPerPage));
  };

  const nextPage = () => {
    const newIndex = (activeIndex + 1) % programs.length;
    setActiveIndex(newIndex);
    setPageIndex(Math.floor(newIndex / itemsPerPage));
  };

  // Navigasi dengan keyboard
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prevPage();
      if (e.key === 'ArrowRight') nextPage();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  return (
    <section id="program-keahlian" className="mb-20 bg-gradient-to-b from-white via-gray-50/30 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="max-w-full lg:max-w-4xl px-4 sm:px-6 lg:px-0 py-10 sm:py-12">

    <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider">
      <span className="text-[#b91c1c] font-bold">//</span>
      <span className="text-[#b91c1c] font-bold ml-1"> Kompetensi Keahlian
</span>
    </p>
  <div className="mt-3 mb-3">
    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
Pilihan Program Keahlian
    </h2>
  </div>
  
  <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-3xl">
    Program keahlian kami fokus pada pembelajaran praktik dan keterampilan industri, 
    membentuk lulusan yang siap kerja dan berwirausaha.
  </p>
</div>


        {/* CONTAINER UTAMA */}
        <div className="relative">
          {/* Tombol Panah Kiri */}
          <button
            onClick={prevPage}
            className="absolute -left-3 sm:-left-5 lg:-left-6 top-1/2 -translate-y-1/2
                     w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12
                     rounded-full bg-white
                     flex items-center justify-center
                     shadow-lg hover:shadow-xl
                     border border-gray-200
                     hover:border-[#b91c1c] hover:text-[#b91c1c]
                     transition-all duration-300
                     transform hover:-translate-x-1 active:scale-95
                     z-20 hidden sm:flex group"
            aria-label="Program sebelumnya"
          >
            <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* GRID PROGRAM */}
          <div className={`
            grid 
            grid-cols-1 
            ${itemsPerPage >= 2 ? 'sm:grid-cols-2' : ''} 
            ${itemsPerPage >= 3 ? 'lg:grid-cols-3' : ''} 
            gap-5 sm:gap-6 lg:gap-7
          `}>
            {visiblePrograms.map((program, idx) => {
              const globalIndex = startIndex + idx;
              const isActive = globalIndex === activeIndex;

              return (
                <div
                  key={program.id}
                  onClick={() => setActiveIndex(globalIndex)}
                  onMouseEnter={() => setIsHovering(program.id)}
                  onMouseLeave={() => setIsHovering(null)}
                  className={`transition-all duration-500 cursor-pointer
                    ${isActive ? 'transform lg:scale-[1.02] z-10' : 'hover:scale-[1.01]'}
                  `}
                >
                  {/* Card Container */}
                  <div className="relative">
                    {/* Background Glow Effect */}
                    <div className={`
                      absolute inset-0 bg-gradient-to-br ${program.color} 
                      rounded-xl blur-lg opacity-0 group-hover:opacity-15 
                      transition-opacity duration-500 -z-10
                      ${isHovering === program.id ? 'opacity-15' : ''}
                    `}></div>

                    {/* Main Card */}
                    <div className={`
                      bg-white rounded-xl overflow-hidden border
                      transition-all duration-300 relative
                      ${isActive 
                        ? 'border-[#b91c1c] shadow-lg' 
                        : 'border-gray-200 shadow-md hover:shadow-lg hover:border-gray-300'}
                    `}>
                      {/* Image Container dengan Overlay */}
                      <div className="relative h-[200px] sm:h-[240px] lg:h-[270px] overflow-hidden">
                        {/* Gambar */}
                        <div className="absolute inset-0 bg-gray-200">
                          <Image
                            src={program.img}
                            alt={program.name}
                            fill
                            className="object-cover transition-transform duration-700 hover:scale-110"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                        </div>
                        
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
                      </div>

                      {/* Card Content */}
                      <div className="p-5 sm:p-6 lg:p-6">
                        {/* Nama Program */}
                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">
                          {program.name}
                        </h3>
                        
                        {/* Deskripsi */}
                        <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-3">
                          {program.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Tombol Panah Kanan */}
          <button
            onClick={nextPage}
            className="absolute -right-3 sm:-right-5 lg:-right-6 top-1/2 -translate-y-1/2
                     w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12
                     rounded-full bg-white
                     flex items-center justify-center
                     shadow-lg hover:shadow-xl
                     border border-gray-200
                     hover:border-[#b91c1c] hover:text-[#b91c1c]
                     transition-all duration-300
                     transform hover:translate-x-1 active:scale-95
                     z-20 hidden sm:flex group"
            aria-label="Program berikutnya"
          >
            <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* NAVIGASI MOBILE & INDICATOR */}
        <div className="mt-10 sm:mt-12">
          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mb-8">
            {Array.from({ length: programs.length }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setActiveIndex(idx);
                  setPageIndex(Math.floor(idx / itemsPerPage));
                }}
                className={`
                  w-7 h-2 rounded-full transition-all duration-300
                  ${activeIndex === idx
                    ? 'bg-[#b91c1c] w-9'
                    : 'bg-gray-300 hover:bg-gray-400'}
                `}
                aria-label={`Program ${idx + 1}`}
              />
            ))}
          </div>

          {/* Mobile Navigation */}
          <div className="flex justify-center gap-4 lg:hidden">
            <button
              onClick={prevPage}
              className="w-11 h-11 rounded-full bg-white 
                       flex items-center justify-center
                       shadow-lg hover:shadow-xl
                       border border-gray-200
                       hover:border-[#b91c1c] hover:text-[#b91c1c]
                       transition-all duration-300"
              aria-label="Program sebelumnya"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={nextPage}
              className="w-11 h-11 rounded-full bg-white 
                       flex items-center justify-center
                       shadow-lg hover:shadow-xl
                       border border-gray-200
                       hover:border-[#b91c1c] hover:text-[#b91c1c]
                       transition-all duration-300"
              aria-label="Program berikutnya"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// Statistik - Desain seperti awal tapi lebih rapi
function Statistik() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const stats = [
    { label: "Siswa Aktif", value: 750 },
    { label: "Guru Bersertifikasi", value: 25 },
    { label: "Staff & Karyawan", value: 200 },
    { label: "Total Alumni", value: 1200 },
  ];

  return (
    <div className="w-full relative py-12 sm:py-16 lg:py-20 overflow-hidden">
      
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/gambar.jpg"
          alt="Background Statistik"
          fill
          className="object-cover w-full brightness-75"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-red-800/75 via-red-700/70 to-red-600/70" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3">
            Statistik Sekolah
          </h2>
          <div className="w-16 sm:w-20 h-0.5 bg-white/60 mx-auto rounded-full"></div>
        </div>

        {/* Statistik Cards */}
        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-[2px]
                         rounded-lg p-5 sm:p-6
                         border border-white/25
                         hover:bg-white/15
                         transition-colors duration-200"
            >
              <div className="text-3xl sm:text-4xl font-bold text-white text-center mb-2">
                {inView ? (
                  <CountUp
                    start={0}
                    end={stat.value}
                    duration={2}
                    separator="."
                  />
                ) : (
                  "0"
                )}
              </div>

              <div className="w-8 h-0.5 bg-white/50 mx-auto mb-3 rounded-full"></div>

              <div className="text-white text-center text-sm sm:text-base font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-white/70 text-sm">
            Data terkini sekolah kami
          </p>
        </div>
      </div>
    </div>
  );
}

 function CircularGallerySection() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const achievements = [
    {
      id: 1,
      name: "Ahmad Rizky Pratama",
      level: "Tingkat Nasional",
      title: "Juara 1 Desain Grafis Nasional",
      description: "Lomba Desain Grafis Nasional – Jakarta",
      image: "/images/kampus.jpg",
      date: "12 Oktober 2024",
    },
    {
      id: 2,
      name: "Tim Olimpiade IPA",
      level: "Tingkat Provinsi",
      title: "Medali Emas Olimpiade Sains",
      description: "Olimpiade Sains Provinsi Jawa Timur – Surabaya",
      image: "/images/kampus.jpg",
      date: "5 Mei 2024",
    },
    {
      id: 3,
      name: "Tim Kesenian SMKN 3 Blitar",
      level: "Tingkat Kota",
      title: "Juara Festival Seni Budaya",
      description: "Festival Seni Budaya Kota Blitar",
      image: "/images/kampus.jpg",
      date: "18 Agustus 2023",
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Prestasi SMKN 3 Blitar
          </h2>
          <p className="max-w-3xl mx-auto text-gray-600 text-lg leading-relaxed">
            Kumpulan pencapaian dan prestasi siswa dalam berbagai jenjang kompetisi
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {achievements.map((item) => (
            <div
              key={item.id}
              className="
                bg-white border border-gray-200 rounded-xl overflow-hidden
                shadow-[8px_10px_26px_rgba(0,0,0,0.12)]
                transition-all duration-300
              "
            >
              {/* IMAGE (TANPA HOVER) */}
              <div className="relative h-52 sm:h-56 bg-gray-100 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent z-10" />

                {isClient && (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              {/* CONTENT */}
              <div className="p-6 lg:p-7">
                {/* JENJANG */}
                <div className="mb-3">
                  <span className="inline-flex items-center px-3 py-1.5 text-xs font-semibold
                                   bg-red-50 text-red-700 rounded-full border border-red-100">
                    {item.level}
                  </span>
                </div>

                {/* JUDUL */}
                <h3 className="text-xl font-bold text-gray-900 mb-5">
                  {item.title}
                </h3>

                {/* NAMA */}
                <p className="text-sm font-semibold text-red-600 mb-1">
                  {item.name}
                </p>

                {/* DESKRIPSI */}
                <p className="text-gray-600 leading-relaxed mb-4">
                  {item.description}
                </p>

                {/* TANGGAL */}
                <div className="pt-4 border-t border-gray-100 flex justify-end">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <span className="font-medium">{item.date}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* BUTTON */}
        <div className="text-center mt-14">
          <button
            className="px-8 py-3.5 font-medium rounded-lg shadow-lg
                       bg-red-700
                       text-white transition-all duration-300"
          >
            Lihat Semua Prestasi
          </button>
        </div>
      </div>
    </section>
  );
}