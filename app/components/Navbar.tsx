"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav className="fixed top-12 left-0 w-full z-50 font-sans">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white/95 backdrop-blur rounded-full shadow-lg h-[72px] flex items-center justify-between px-8">

          {/* LOGO */}
          <Link href="/" className="flex items-center ml-10">
            <img src="/images/sekolah.png" alt="SMKN 3 Blitar" className="h-12 w-auto" />
          </Link>

          {/* DESKTOP MENU */}
          {isDesktop && (
            <ul className="flex items-center gap-5 text-[15px] lg:text-[16px] font-normal text-gray-800 transform -translate-x-16">
              <NavItem href="/">Beranda</NavItem>

              <Dropdown label="Profil" name="profil" active={dropdown === "profil"} setDropdown={setDropdown}>
                <DropdownItem href="/tentang-sekolah">Tentang Sekolah</DropdownItem>
                <DropdownItem href="/visi-misi">Visi & Misi</DropdownItem>
                <DropdownItem href="/galeri">Galeri</DropdownItem>
              </Dropdown>

              <Dropdown label="Konsentrasi Keahlian" name="keahlian" active={dropdown === "keahlian"} setDropdown={setDropdown}>
                <DropdownItem href="/perhotelan">Perhotelan</DropdownItem>
                <DropdownItem href="/kuliner">Kuliner</DropdownItem>
                <DropdownItem href="/dkv">DKV</DropdownItem>
                <DropdownItem href="/busana">Busana</DropdownItem>
                <DropdownItem href="/kecantikan">Kecantikan</DropdownItem>
                <DropdownItem href="/kreatif">Kreatif</DropdownItem>
              </Dropdown>

              <Dropdown label="Siswa" name="siswa" active={dropdown === "siswa"} setDropdown={setDropdown}>
                <DropdownItem href="/prestasi">Prestasi</DropdownItem>
                <DropdownItem href="/ekstrakurikuler">Ekstrakurikuler</DropdownItem>
              </Dropdown>

              <NavItem href="/berita">Berita</NavItem>
              <NavItem href="/kontak">Kontak</NavItem>
            </ul>
          )}

          {/* MOBILE BUTTON */}
          {!isDesktop && (
            <button onClick={() => setOpen(!open)} className="text-2xl text-gray-800 hover:text-red-600 !transition-colors !duration-300">
              {open ? "✕" : "☰"}
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

/* ================= COMPONENTS ================= */

function NavItem({ href, children }: any) {
  return (
    <li className="relative group">
      <Link 
        href={href} 
        className="py-2 text-gray-800 font-normal relative transition-colors duration-300 hover:!text-red-600"
        style={{ transition: 'color 0.3s ease' }}
      >
        {children}
        {/* Underline hover smooth */}
        <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-red-600 transition-all duration-300 group-hover:w-full"></span>
      </Link>
    </li>
  );
}

function Dropdown({ label, name, active, setDropdown, children }: any) {
  const closeTimeout = useRef<any>(null);

  const handleEnter = () => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setDropdown(name);
  };

  const handleLeave = () => {
    closeTimeout.current = setTimeout(() => setDropdown(null), 700);
  };

  const handleClick = () => {
    setDropdown(prev => (prev === name ? null : name));
  };

  return (
    <li className="relative px-1" onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
      <button
        onClick={handleClick}
        className="py-2 flex items-center gap-1 cursor-pointer text-gray-800 font-normal relative group hover:!text-red-600"
        style={{ transition: 'color 0.3s ease' }}
      >
        {label} <span className="text-xs">▾</span>
        {/* Underline hover untuk menu utama */}
        <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-red-600 transition-all duration-300 group-hover:w-full"></span>
      </button>

      {active && (
        <ul className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg px-2 py-1 w-56 min-w-max transition-all duration-200">
          {children}
        </ul>
      )}
    </li>
  );
}

function DropdownItem({ href, children }: any) {
  return (
    <li>
      <Link 
        href={href} 
        className="block px-4 py-2 text-gray-800 rounded-md hover:!text-red-600"
        style={{ transition: 'color 0.3s ease' }}
      >
        {children}
      </Link>
    </li>
  );
}
