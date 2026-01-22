"use client";

import { useEffect, useState } from "react";

/* =======================
   SECTION PRESTASI
======================= */
function PrestasiSection() {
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

    {
      id: 4,
      name: "Ahmad Rizky Pratama",
      level: "Tingkat Nasional",
      title: "Juara 1 Desain Grafis Nasional",
      description: "Lomba Desain Grafis Nasional – Jakarta",
      image: "/images/kampus.jpg",
      date: "12 Oktober 2024",
    },
    {
      id: 5,
      name: "Tim Olimpiade IPA",
      level: "Tingkat Provinsi",
      title: "Medali Emas Olimpiade Sains",
      description: "Olimpiade Sains Provinsi Jawa Timur – Surabaya",
      image: "/images/kampus.jpg",
      date: "5 Mei 2024",
    },
    {
      id: 6,
      name: "Tim Kesenian SMKN 3 Blitar",
      level: "Tingkat Kota",
      title: "Juara Festival Seni Budaya",
      description: "Festival Seni Budaya Kota Blitar",
      image: "/images/kampus.jpg",
      date: "18 Agustus 2023",
    },

    /* BARIS KE-3 */
    {
      id: 7,
      name: "Siti Aisyah",
      level: "Tingkat Nasional",
      title: "Juara 2 Lomba UI/UX Design",
      description: "Kompetisi UI/UX Nasional – Bandung",
      image: "/images/kampus.jpg",
      date: "20 November 2024",
    },
    {
      id: 8,
      name: "Tim Robotika",
      level: "Tingkat Provinsi",
      title: "Juara 1 Robot Line Follower",
      description: "Lomba Robotika Jawa Timur – Malang",
      image: "/images/kampus.jpg",
      date: "10 September 2024",
    },
    {
      id: 9,
      name: "Rizal Maulana",
      level: "Tingkat Kota",
      title: "Juara 1 Fotografi Pelajar",
      description: "Festival Fotografi Kota Blitar",
      image: "/images/kampus.jpg",
      date: "2 Agustus 2024",
    },

    /* BARIS KE-4 */
    {
      id: 10,
      name: "Dina Putri Lestari",
      level: "Tingkat Nasional",
      title: "Finalis LKS Nasional Multimedia",
      description: "Lomba Kompetensi Siswa Nasional – Jakarta",
      image: "/images/kampus.jpg",
      date: "15 Juli 2024",
    },
    {
      id: 11,
      name: "Tim Paskibra",
      level: "Tingkat Provinsi",
      title: "Juara 1 PBB Variasi",
      description: "Lomba Paskibra Provinsi – Kediri",
      image: "/images/kampus.jpg",
      date: "28 Juni 2024",
    },
    {
      id: 12,
      name: "Fajar Ramadhan",
      level: "Tingkat Kota",
      title: "Juara Cipta Puisi Pelajar",
      description: "Festival Sastra Kota Blitar",
      image: "/images/kampus.jpg",
      date: "12 Maret 2024",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Prestasi SMKN 3 Blitar
          </h2>
          <p className="max-w-3xl mx-auto text-gray-600 text-lg">
            Kumpulan pencapaian dan prestasi siswa dalam berbagai jenjang kompetisi
          </p>
        </div>

        {/* GRID 12 CARD */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden
                         shadow-[8px_10px_26px_rgba(0,0,0,0.12)]"
            >
              {/* IMAGE */}
              <div className="relative h-52 bg-gray-100">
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
              <div className="p-6">
                <span className="inline-block mb-3 px-3 py-1.5 text-xs font-semibold
                                 bg-red-50 text-red-700 rounded-full border border-red-100">
                  {item.level}
                </span>

                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>

                <p className="text-sm font-semibold text-red-600 mb-1">
                  {item.name}
                </p>

                <p className="text-gray-600 mb-4">
                  {item.description}
                </p>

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
      </div>
    </section>
  );
}

/* =======================
   PAGE
======================= */
export default function PrestasiPage() {
  return (
    <div className="overflow-x-hidden">
      {/* HERO */}
      <section
        className="relative min-h-[80vh] bg-cover bg-center"
        style={{ backgroundImage: "url(/images/gambar.jpg)" }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/90 via-red-600/60 to-transparent" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 min-h-[80vh] flex items-center justify-center">
          <div className="text-white text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4">
              Prestasi
            </h1>
            <p className="text-white/90 text-lg max-w-3xl mx-auto">
              Koleksi prestasi siswa SMKN 3 Blitar.
            </p>
          </div>
        </div>
      </section>

      {/* PRESTASI */}
      <PrestasiSection />
    </div>
  );
}
