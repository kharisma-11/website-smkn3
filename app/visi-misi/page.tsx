import Link from 'next/link';

export default function TentangSekolahPage() {
  return (
    <div className="overflow-x-hidden">

      {/* Hero Section Visi Misi - DIPERBAIKI untuk mobile */}
      <section className="relative min-h-[60vh] sm:min-h-[70vh] md:min-h-[80vh] lg:min-h-[100vh] bg-cover bg-center" style={{ backgroundImage: 'url(/images/gambar.jpg)' }}>
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/90 via-red-600/60 to-transparent" />
        
        {/* TAMBAHKAN PADDING TOP EXTRA UNTUK MOBILE */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 min-h-[60vh] sm:min-h-[70vh] md:min-h-[80vh] flex items-center justify-center pt-29 sm:pt-16 md:pt-20 lg:pt-70">
          <div className="text-white max-w-4xl text-center mt-0 sm:mt-4 md:mt-5 px-4">
            <h1 className="font-extrabold leading-tight text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-4 sm:mb-5 md:mb-6">
              Visi & Misi
            </h1>
            {/* Deskripsi */}
            <p className="text-white/90 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed max-w-full sm:max-w-2xl md:max-w-3xl mx-auto mb-6 sm:mb-8 md:mb-10">
              Pedoman dan arah pendidikan di SMK Negeri 3 Blitar dalam membentuk generasi unggul 
              yang siap menghadapi tantangan masa depan.
            </p>
          </div>
        </div>
      </section>

      {/* Visi Section - Diperbarui */}
    <section
  id="visi-misi"
  className="py-4 sm:py-10 md:py-6 lg:py-14 bg-white"
>
  <div className="mb-6 sm:mb-8">
    {/* Simple Header */}
    <div className="text-center mb-6 sm:mb-1 mt-5">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
        Visi Sekolah
      </h2>
      <div className="w-10 sm:w-12 h-0.5 sm:h-1 bg-red-600 mx-auto mb-2"></div>
    </div>

    {/* Text Only Layout */}
    <div className="max-w-2xl mx-auto">
      <div className="text-center">
        {/* Main Statement */}
        <div className="mb-6">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 mt-12">
            "{" "}Menjadikan Tamatan Unggul{" "}"
          </h3>

          {/* Description */}
          <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
            dibidang{" "}
            <span className="font-semibold text-gray-900">Imtaq</span>,{" "}
            <span className="font-semibold text-gray-900">Iptek</span>,{" "}
            <span className="font-semibold text-gray-900">berkarakter</span>{" "}
            dan{" "}
            <span className="font-semibold text-gray-900">
              berwawasan lingkungan
            </span>{" "}
            yang dapat bekerja dan dapat melanjutkan ke jenjang pendidikan
            lebih tinggi.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

{/* Misi Section */}
<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-6 lg:py-6">
  <div className="text-center mb-10 sm:mb-12 md:mb-14 lg:mb-16">
    <h3 className="font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl text-gray-900 mb-3 sm:mb-4">
      Misi Kami
    </h3>
    <div className="w-10 sm:w-12 h-0.5 sm:h-1 bg-red-600 mx-auto mb-2"></div>
  </div>

  {/* Grid Misi */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 pb-8 sm:pb-10 md:pb-12">
    {[
      {
        number: "01",
        title: "Pendidikan Berbasis Industri",
        desc: "Menyelenggarakan pendidikan yang selaras dengan kebutuhan industri terkini melalui kurikulum dinamis dan praktik langsung di lapangan.",
        color: "from-red-50 to-white",
      },
      {
        number: "02",
        title: "Pengembangan Teknologi",
        desc: "Mengintegrasikan teknologi digital dalam pembelajaran untuk mempersiapkan siswa menghadapi era revolusi industri 4.0.",
        color: "from-blue-50 to-white",
      },
      {
        number: "03",
        title: "Fasilitas Modern",
        desc: "Menyediakan laboratorium dan workshop lengkap dengan peralatan terkini untuk mendukung pembelajaran praktik yang optimal.",
        color: "from-emerald-50 to-white",
      },
      {
        number: "04",
        title: "Pembentukan Karakter",
        desc: "Membangun karakter siswa melalui pendidikan nilai-nilai luhur, kedisiplinan, dan tanggung jawab sosial.",
        color: "from-amber-50 to-white",
      },
      {
        number: "05",
        title: "Kemitraan Strategis",
        desc: "Memperkuat jaringan kerjasama dengan perusahaan dan industri untuk peluang magang dan penempatan kerja.",
        color: "from-purple-50 to-white",
      },
      {
        number: "06",
        title: "SDM Berkualitas",
        desc: "Meningkatkan kompetensi guru melalui program pengembangan profesional berkelanjutan dan sertifikasi.",
        color: "from-cyan-50 to-white",
      },
    ].map((item, index) => (
      <div key={index} className="group relative">
        <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 rounded-xl sm:rounded-2xl shadow-lg group-hover:shadow-xl sm:group-hover:shadow-2xl transition-all duration-300 transform group-hover:-translate-y-1 sm:group-hover:-translate-y-2"></div>
        <div className="absolute inset-0 border border-gray-200 rounded-xl sm:rounded-2xl group-hover:border-red-200 transition-colors"></div>

        <div className="relative p-5 sm:p-6 md:p-7 lg:p-8 h-full">
          <div
            className={`absolute -top-3 -left-3 sm:-top-4 sm:-left-4 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br ${item.color} rounded-xl sm:rounded-2xl shadow-lg flex items-center justify-center`}
          >
            <span className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800">
              {item.number}
            </span>
          </div>

          <div className="pt-6 sm:pt-8 md:pt-10 lg:pt-12">
            <h4 className="font-bold text-base sm:text-lg md:text-xl text-gray-900 mb-3 sm:mb-4 group-hover:text-red-600 transition-colors">
              {item.title}
            </h4>
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              {item.desc}
            </p>
          </div>

          <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-gray-100">
            <div className="flex items-center text-xs sm:text-sm text-gray-500">
              <div className="w-6 sm:w-8 h-0.5 bg-gradient-to-r from-red-400 to-red-300 mr-2"></div>
              <span>Pilar {index + 1}</span>
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>

    </div>
  );
}