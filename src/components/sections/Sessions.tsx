"use client";

import { SESSIONS } from "@/constants";
import AmbientParticles from "@/components/ui/AmbientParticles";
import SessionCollection from "@/components/sections/SessionCollection";
import Link from "next/link";

export default function Sessions() {
  const latestSessions = SESSIONS.slice(0, 3);

  return (
    <section id="sessions" className="theme-section relative overflow-hidden px-6 py-24">
      <AmbientParticles count={40} />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 font-mono text-sm uppercase tracking-[0.18em] text-purple-500">Events &amp; sessions</p>
            <h2 className="mb-4 text-4xl font-bold text-glow md:text-5xl">Sharing what I learn</h2>
            <p className="theme-muted max-w-xl text-lg">
              Workshops and talks on cloud, web development, security, and AI.
            </p>
          </div>
          <Link href="/sessions" className="inline-flex items-center gap-2 rounded-full bg-[#7342E2] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-purple-500/20 transition hover:-translate-y-0.5 hover:bg-[#6233CB]">
            Browse past sessions <span aria-hidden="true">-&gt;</span>
          </Link>
        </div>

        <p className="theme-subtle mb-4 text-xs font-mono uppercase tracking-widest">Latest 3 sessions</p>
        <SessionCollection sessions={latestSessions} />
      </div>
    </section>
  );
}
