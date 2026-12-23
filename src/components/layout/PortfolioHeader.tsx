"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRightCircle, Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/constants";
import BrandMark from "./BrandMark";

export default function PortfolioHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const pathname = usePathname();
  const siteHref = (href: string) => pathname === "/" ? href : `/${href}`;

  useEffect(() => {
    const updateHeader = () => setHasScrolled(window.scrollY > 12);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 text-slate-900 transition-colors duration-300 dark:text-white ${hasScrolled ? "border-b border-slate-200/70 bg-white/75 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/75" : "border-b border-transparent bg-transparent"}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 sm:py-5" aria-label="Main navigation">
        <Link href="/#home" className="flex items-center gap-2" aria-label="Pasindu Jayasundara home">
          <BrandMark className="h-8 w-8" />
          <span className="font-heading text-xl font-bold tracking-tight">PASINDU.J</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.name} href={siteHref(link.href)} className="text-sm font-medium text-slate-600 transition hover:text-purple-700 dark:text-slate-300 dark:hover:text-purple-300">
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a href="https://www.linkedin.com/in/pasindu-jayasundara/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#7342E2] px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-purple-500/20 transition hover:brightness-110">
            Hire Me <ArrowRightCircle size={16} />
          </a>
          <Link href={siteHref("#contact")} className="rounded-full border border-slate-300 px-4 py-2.5 text-sm font-medium transition hover:border-purple-500 dark:border-white/20">
            Contact
          </Link>
        </div>

        <button className="p-2 md:hidden" onClick={() => setMenuOpen(true)} aria-label="Open navigation menu">
          <Menu size={26} />
        </button>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 p-6 text-white backdrop-blur-xl md:hidden">
          <div className="flex items-center justify-between">
            <Link href="/#home" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 font-heading text-xl font-bold"><BrandMark className="h-8 w-8" /> PASINDU.J</Link>
            <button onClick={() => setMenuOpen(false)} aria-label="Close navigation menu"><X size={28} /></button>
          </div>
          <div className="mt-10 flex flex-col gap-6">
            {NAV_LINKS.map((link) => (
              <Link key={link.name} href={siteHref(link.href)} onClick={() => setMenuOpen(false)} className="text-2xl font-semibold transition hover:text-purple-300">
                {link.name}
              </Link>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-3">
            <a href="https://www.linkedin.com/in/pasindu-jayasundara/" target="_blank" rel="noreferrer" className="rounded-full bg-[#7342E2] px-5 py-4 text-center font-bold">Hire Me</a>
            <Link href={siteHref("#contact")} onClick={() => setMenuOpen(false)} className="rounded-full border border-white/20 px-5 py-4 text-center font-bold">Contact</Link>
          </div>
        </div>
      )}
    </header>
  );
}
