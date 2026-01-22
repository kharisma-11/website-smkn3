'use client';
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100 mt-8 sm:mt-12">
      {/* Main Footer */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
        
        {/* Container untuk desktop */}
        <div className="mx-auto max-w-full lg:max-w-7xl">
          {/* Grid Layout - Responsif untuk semua device */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 mb-8 sm:mb-10 lg:mb-12">
            
            {/* Brand Section */}
            <div className="space-y-4">
              <div>
                <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-red-600 mb-2">
                  SMKN 3 BLITAR
                </h2>
                <div className="w-10 sm:w-12 h-1 bg-red-500 rounded-full"></div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Sekolah Menengah Kejuruan unggulan yang membentuk generasi 
                berkarakter, kompeten, dan siap bersaing di dunia kerja.
              </p>
            </div>
            
            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wider">
                Menu Utama
              </h3>
              <div className="space-y-3">
                {['Beranda', 'Profil Sekolah', 'Program Keahlian', 'PPDB Online', 'Galeri', 'Kontak'].map((item) => (
                  <Link 
                    key={item}
                    href={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
                    className="block text-gray-600 hover:text-red-600 text-sm transition-colors duration-200"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>
            
            {/* Programs */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wider">
                Program Keahlian
              </h3>
              <div className="space-y-3">
                {['Perhotelan', 'Kuliner', 'DKV', 'Kecantikan', 'Busana Butik', 'Kriya Kreatif'].map((item) => (
                  <Link 
                    key={item}
                    href={`/program/${item.toLowerCase().replace(/\s+/g, '-')}`}
                    className="block text-gray-600 hover:text-red-600 text-sm transition-colors duration-200"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>
            
            {/* Contact */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wider">
                Kontak Kami
              </h3>
              <div className="space-y-3 text-sm text-gray-600">
                <p className="leading-relaxed">
                  <span className="font-medium">Alamat:</span><br />
                  Jl. Raya Nglegok, Blitar<br />
                  Jawa Timur 66181
                </p>
                <p>
                  <span className="font-medium">Telepon:</span><br />
                  (0342) 801-1234
                </p>
                <p>
                  <span className="font-medium">Email:</span><br />
                  info@smkn3blitar.sch.id
                </p>
              </div>
            </div>
          </div>
          
          {/* Divider */}
          <div className="border-t border-gray-200 my-6 sm:my-8"></div>
          
          {/* Bottom Bar - Fixed layout untuk mobile */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-gray-500 text-sm text-center sm:text-left order-2 sm:order-1">
              © {currentYear} SMK Negeri 3 Blitar. Hak cipta dilindungi.
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-sm order-1 sm:order-2 mb-4 sm:mb-0">
              <Link href="/privacy" className="text-gray-500 hover:text-red-600 transition-colors whitespace-nowrap">
                Kebijakan Privasi
              </Link>
              <Link href="/terms" className="text-gray-500 hover:text-red-600 transition-colors whitespace-nowrap">
                Syarat & Ketentuan
              </Link>
              <Link href="/sitemap" className="text-gray-500 hover:text-red-600 transition-colors whitespace-nowrap">
                Peta Situs
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}