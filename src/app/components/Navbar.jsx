"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "@/assets/4.png";

const LINKS = [
  { id: "vision", label: "Visión" },
  { id: "acerca", label: "Acerca" },
  { id: "creencias", label: "Creencias" },
  { id: "testimonios", label: "Testimonios" },
  { id: "contacto", label: "Contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const barBg = scrolled
    ? "bg-gray-900 border-b border-[#F6EFA6] shadow-sm"
    : "bg-slate-900/70 backdrop-blur-sm border-b border-slate-900/0";
  const linkColor = scrolled ? "text-slate-100 hover:text-slate-100" : "text-slate-100 hover:text-white";
  const burgerBar = scrolled ? "bg-slate-200" : "bg-white";

  // close menu when navigating
  const onNavigate = () => setOpen(false);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${barBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="h-20 flex items-center justify-between">
          {/* Logo plate (unchanged) */}
          <Link href="#hero" aria-label="Inicio" className="flex items-center">
            <span className="inline-flex items-center rounded-xl ring-1 ring-[#F6EFA6] shadow-sm px-2 py-1">
              <Image
                src={logo}
                alt="Cristo Es La Roca Logo"
                width={200}
                height={60}
                priority
                className="drop-shadow-sm"
              />
            </span>
          </Link>

          {/* Desktop nav (unchanged) */}
          <nav className="hidden md:flex items-center gap-8 font-semibold">
            {LINKS.map((l) => (
              <Link
                key={l.id}
                href={`#${l.id}`}
                className={`${linkColor} transition underline-offset-4 hover:underline`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Mobile toggle (unchanged) */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg hover:bg-white/10"
            aria-label="Abrir menú"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <div className={`w-6 h-[2px] ${burgerBar} mb-[6px]`} />
            <div className={`w-6 h-[2px] ${burgerBar}`} />
          </button>
        </div>
      </div>

      {/* --- Premium Mobile Dropdown Only (replaces your old block) --- */}
      {/* Backdrop */}
      <div
        className={`md:hidden fixed inset-0 z-40 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        } bg-black/40`}
        onClick={() => setOpen(false)}
      />

      {/* Sheet panel under the navbar */}
      <div
        id="mobile-menu"
        className={`md:hidden fixed z-50 inset-x-0 top-20 px-4 transition-all duration-300 ${
          open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="mx-auto max-w-7xl">
          <div className="rounded-2xl border border-[#F6EFA6]/70 bg-white shadow-2xl overflow-hidden">
            {/* header row inside sheet */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
              <span className="text-sm font-semibold text-slate-800">Menú</span>
              <button
                onClick={() => setOpen(false)}
                className="rounded-md p-2 hover:bg-slate-50"
                aria-label="Cerrar menú"
              >
                {/* close icon */}
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-slate-600">
                  <path
                    fill="currentColor"
                    d="M6.4 4.99 4.99 6.4 10.59 12l-5.6 5.6 1.41 1.41L12 13.41l5.6 5.6 1.41-1.41L13.41 12l5.6-5.6-1.41-1.41L12 10.59z"
                  />
                </svg>
              </button>
            </div>

            {/* links */}
            <nav className="py-2">
              {LINKS.map((l, idx) => (
                <Link
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={onNavigate}
                  className="flex items-center justify-between px-4 py-4 text-slate-800 hover:bg-slate-50 transition"
                >
                  <div className="flex items-center gap-3">
                    {/* yellow dot accent */}
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F5C400]" />
                    <span className="font-semibold">{l.label}</span>
                  </div>
                  {/* chevron */}
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-slate-400">
                    <path fill="currentColor" d="M9 6l6 6-6 6" />
                  </svg>
                </Link>
              ))}
            </nav>

            {/* bottom action */}
            <div className="border-t border-slate-200 px-4 py-3 bg-slate-50/60">
              <a
                href="#contacto"
                onClick={onNavigate}
                className="inline-flex w-full items-center justify-center rounded-full bg-[#F5C400] text-slate-900 font-semibold px-5 py-3 hover:brightness-105 transition"
              >
                Contáctanos
              </a>
            </div>
          </div>
        </div>
      </div>
      {/* --- end premium mobile dropdown --- */}
    </header>
  );
}
