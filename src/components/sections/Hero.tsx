"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRightCircle,
  Code,
  Menu,
  X,
  Github,
  Linkedin,
  Mail
} from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";
import Image from "next/image";
import BrandMark from "../layout/BrandMark";

const HeroScene = dynamic(() => import("../3d/HeroScene"), { ssr: false });

import { NAV_LINKS, PERSONAL_INFO } from "@/constants";

const Hero = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const updateHeader = () => setHasScrolled(window.scrollY > 12);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <section id="home" className="hero-shell relative w-full min-h-screen font-body overflow-hidden">
      {/* 3D Background */}
      <HeroScene />

      {/* Navbar */}
      <nav className={`fixed inset-x-0 top-0 z-50 text-slate-900 transition-colors duration-300 dark:text-white ${hasScrolled ? "border-b border-slate-200/70 bg-white/95 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/95" : "border-b border-transparent bg-transparent"}`} aria-label="Main navigation">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:min-h-20 sm:px-8 sm:py-5">
        <div className="flex items-center gap-2">
            <BrandMark className="h-8 w-8" />
            <span className="hero-strong whitespace-nowrap font-heading text-lg tracking-tight sm:text-xl">PASINDU.J</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://www.linkedin.com/in/pasindu-jayasundara/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#7342E2] text-white rounded-full px-5 py-2.5 text-sm font-medium hover:brightness-110 transition-all shadow-lg shadow-purple-500/40 flex items-center gap-2 border border-white/10"
          >
            Hire Me <ArrowRightCircle size={16} />
          </a>
          <Link
            href="#contact"
            className="hero-panel backdrop-blur-md border rounded-full px-5 py-2.5 text-sm font-medium transition-all"
          >
            Contact
          </Link>
        </div>

        <button
          className="hero-strong md:hidden p-2"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Toggle menu"
        >
          <Menu size={28} />
        </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="hero-menu-backdrop fixed inset-0 z-40 backdrop-blur-[4px]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.45 }}
              className="hero-menu fixed right-0 top-0 z-50 w-[min(88vw,360px)] h-[100dvh] p-6 flex flex-col border-l"
            >
              <div className="flex items-center justify-between mb-8">
                <BrandMark className="h-8 w-8" />
                <button onClick={() => setIsMenuOpen(false)} className="hero-strong">
                  <X size={28} />
                </button>
              </div>

              <div className="hero-divider h-px mb-8" />

              <div className="flex flex-col gap-6">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.18 + i * 0.07 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="hero-strong text-2xl font-heading hover:text-[#7342E2] transition-colors"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-auto flex flex-col gap-4">
                <a
                  href="https://www.linkedin.com/in/pasindu-jayasundara/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#7342E2] text-white rounded-full py-4 font-bold shadow-lg shadow-purple-500/20 text-center"
                >
                    Hire Me
                </a>
                <Link
                  href="#contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="hero-panel w-full rounded-full py-4 font-bold text-center border"
                >
                    Contact
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-center px-4 pt-16 sm:px-8 sm:pt-20">
        <div className="max-w-[700px] -translate-y-16 pt-[clamp(12px,3vw,28px)] sm:-translate-y-8">
          <motion.div
            initial={false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="hero-badge mb-5 inline-flex max-w-full items-center gap-2 rounded-lg border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.08em] backdrop-blur-sm sm:mb-6 sm:gap-3 sm:px-3 sm:text-xs sm:tracking-wider"
          >
            <Image
              src="/images/microsoft-ambassador-badges.png"
              alt="Microsoft Learn and Student Ambassador badges"
              width={90}
              height={40}
              priority
              className="h-auto w-[76px] shrink-0 drop-shadow-sm sm:w-[110px]"
            />
            <span className="min-w-0">Microsoft Student Ambassador</span>
          </motion.div>

          <motion.h1
            custom={0}
            initial={false}
            animate="visible"
            variants={fadeUp}
            className="mb-8 font-heading text-[clamp(2rem,8.2vw,4.5rem)] leading-[1.08] tracking-[-0.04em] sm:mb-12"
          >
            <span className="hero-strong block">Full-Stack</span>
            <span className="flex flex-wrap items-center gap-2 text-[#7342E2] sm:flex-nowrap sm:gap-3">
              Software Engineer <Code size={32} className="hero-faint hidden sm:block" />
            </span>
          </motion.h1>

          <motion.p
            custom={1}
            initial={false}
            animate="visible"
            variants={fadeUp}
            className="hero-muted mb-8 max-w-xl border-l-2 border-[#7342E2] py-2 pl-4 text-[clamp(1rem,2.5vw,1.25rem)] leading-[1.6] sm:mb-12 sm:pl-6"
          >
            I build reliable, user-focused software and immersive digital experiences.
          </motion.p>

          <motion.div
            custom={2}
            initial={false}
            animate="visible"
            variants={fadeUp}
            className="mt-12 flex flex-wrap items-center gap-4 sm:mt-8 sm:gap-6"
          >
            <Link
              href="#projects"
              className="inline-flex items-center justify-between gap-4 rounded-full bg-[#7342E2] px-6 py-4 text-[clamp(0.9rem,2vw,1rem)] font-semibold text-white shadow-[0_4px_24px_rgba(115,66,226,0.4)] transition-all hover:scale-[1.04] hover:brightness-110 active:scale-[0.96] group sm:gap-8 sm:px-8 sm:py-5"
            >
              <span>See What I Build</span>
              <ArrowRightCircle size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>

            <div className="flex items-center gap-2.5 sm:gap-4">
              {[
                { icon: Github, href: PERSONAL_INFO.github },
                { icon: Linkedin, href: PERSONAL_INFO.linkedin },
                { icon: Mail, href: `mailto:${PERSONAL_INFO.email}` }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social p-3 rounded-full border transition-all"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
