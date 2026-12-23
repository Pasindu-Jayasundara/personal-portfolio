"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion } from "framer-motion";
import { CalendarDays, MapPin, Monitor, Play, Users, X } from "lucide-react";

type Session = {
  title: string;
  mode: string;
  date?: string;
  location?: string;
  organizer?: string;
  desc: string;
  details?: string;
  images?: string[];
  videos?: string[];
};

export default function SessionCollection({ sessions }: { sessions: Session[] }) {
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);
  const [portalReady, setPortalReady] = useState(false);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const mediaItems = selectedSession
    ? [
        ...(selectedSession.images ?? []).map((src) => ({ kind: "photo" as const, src })),
        ...(selectedSession.videos ?? []).map((src) => ({ kind: "video" as const, src })),
      ]
    : [];

  useEffect(() => {
    setPortalReady(true);
  }, []);

  useEffect(() => {
    if (!selectedSession) return;
    dialogRef.current?.scrollTo({ top: 0 });
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedSession(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedSession]);

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {sessions.map((session, index) => (
          <motion.button
            key={session.title}
            type="button"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07 }}
            viewport={{ once: true }}
            onClick={() => setSelectedSession(session)}
            className="glass-morphism theme-card-hover group w-full rounded-3xl border border-transparent p-7 text-left transition-all hover:border-purple-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="rounded-2xl bg-purple-600/10 p-3 text-purple-400 transition-colors group-hover:bg-purple-600 group-hover:text-white">
                <Users size={22} />
              </span>
              <span className="theme-subtle flex items-center gap-2 text-xs font-medium">
                <Monitor size={15} /> {session.mode}
              </span>
            </div>
            <h3 className="mb-3 text-xl font-bold leading-tight transition-colors group-hover:text-purple-400">
              {session.title}
            </h3>
            <p className="theme-muted mb-6 line-clamp-3 leading-relaxed">{session.desc}</p>
            <div className="theme-subtle flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              {session.date && <span className="flex items-center gap-2"><CalendarDays size={15} />{session.date}</span>}
              {session.location && <span className="flex items-center gap-2"><MapPin size={15} />{session.location}</span>}
            </div>
            <p className="mt-5 text-sm font-semibold text-purple-400">View session details <span aria-hidden="true">-&gt;</span></p>
          </motion.button>
        ))}
      </div>

      {portalReady && selectedSession && createPortal((
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#080609]/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedSession(null)}
        >
          <div className="relative isolate my-auto w-full max-w-3xl">
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="session-dialog-title"
            ref={dialogRef}
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.26, ease: "easeOut" }}
            className="relative z-10 my-auto max-h-[88dvh] w-full max-w-3xl overflow-y-auto rounded-[1.75rem] border border-purple-300/30 bg-white p-3 text-slate-900 shadow-[0_28px_100px_-28px_rgba(115,66,226,0.4)] sm:p-4"
            onClick={(event) => event.stopPropagation()}
          >
            <header className="relative isolate overflow-hidden rounded-[1.35rem] border border-purple-300/20 bg-[#171321] p-6 sm:p-8">
              <svg className="pointer-events-none absolute bottom-0 right-0 h-36 w-[82%] opacity-40 sm:h-44" viewBox="0 0 800 180" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="modal-flame-bg" x1="0" x2="0" y1="1" y2="0">
                    <stop offset="0%" stopColor="#4c1d95" />
                    <stop offset="58%" stopColor="#7342e2" />
                    <stop offset="100%" stopColor="#c4b5fd" />
                  </linearGradient>
                </defs>
                <path d="M0 165 C90 154 160 170 240 160 C330 150 390 168 480 158 C570 148 650 168 800 154 L800 180 L0 180Z" fill="#4c1d95" />
                {[280, 390, 500, 610, 720].map((x, index) => (
                  <g key={x} transform={`translate(${x} 0) scale(${index % 2 ? 0.8 : 1} 1)`}>
                    <path className="session-flame-tongue" style={{ animationDelay: `${index * -0.22}s` }} d="M0 166 C-12 144 -8 126 7 107 C18 92 14 73 29 51 C35 41 39 31 42 22 C49 45 56 57 62 72 C72 94 58 112 77 126 C84 108 91 94 102 80 C104 106 115 121 114 140 C113 151 108 160 105 166Z" fill="url(#modal-flame-bg)" />
                  </g>
                ))}
              </svg>
              <button
                type="button"
                onClick={() => setSelectedSession(null)}
                aria-label="Close session details"
                className="absolute right-4 top-4 z-20 rounded-full border border-white/20 bg-black/20 p-2 text-slate-200 transition hover:border-purple-300 hover:bg-purple-500/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
              >
                <X size={18} />
              </button>
              <div className="relative z-10 max-w-2xl pr-8">
                <div className="mb-5 flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-purple-300">
                  <span className="h-2 w-2 rounded-full bg-purple-300 shadow-[0_0_12px_rgba(167,139,250,0.7)]" /> In the room
                  {selectedSession.date && <span className="ml-2 border-l border-white/15 pl-3 text-purple-100/65">{selectedSession.date}</span>}
                </div>
                <h2 id="session-dialog-title" className="mb-4 text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-4xl">
                  {selectedSession.title}
                </h2>
                <p className="max-w-xl text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
                  {selectedSession.details ?? selectedSession.desc}
                </p>
              </div>
              <div className="relative z-10 mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/15 pt-4 text-xs text-slate-300">
                <span className="flex items-center gap-2"><Monitor size={14} className="text-purple-300" />{selectedSession.mode}</span>
                {selectedSession.location && <span className="flex items-center gap-2"><MapPin size={14} className="text-purple-300" />{selectedSession.location}</span>}
                {selectedSession.organizer && <span className="flex items-center gap-2"><Users size={14} className="text-purple-300" />{selectedSession.organizer}</span>}
              </div>
            </header>
            <div className="px-2 pb-4 sm:px-4">
            {mediaItems.length > 0 && (
              <div className="mt-4">
                <div className="mb-4 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">Session moments</h3>
                    <p className="mt-1 text-xs text-slate-500">Hover or focus a card to reveal it</p>
                  </div>
                  <p className="font-mono text-xs text-purple-700">{mediaItems.length} frames</p>
                </div>
                  <div className="group/rail overflow-hidden py-2">
                    <div
                      className="session-photo-track flex w-max items-end gap-0 group-hover/rail:[animation-play-state:paused] group-focus-within/rail:[animation-play-state:paused] motion-reduce:animate-none"
                      style={{ animationDuration: `${Math.max(27, mediaItems.length * 3)}s` }}
                    >
                    {[0, 1].map((copy) => (
                      <div key={copy} className="flex items-end gap-3 pr-3" aria-hidden={copy === 1}>
                        {mediaItems.map((item, index) => (
                          <div
                            key={`${copy}-${item.kind}-${item.src}`}
                            tabIndex={copy === 0 ? 0 : -1}
                            onMouseEnter={() => item.kind === "video" && setActiveVideo(item.src)}
                            onMouseLeave={(event) => {
                              if (item.kind === "video") {
                                event.currentTarget.querySelector("video")?.pause();
                                setActiveVideo(null);
                              }
                            }}
                            onFocus={() => item.kind === "video" && setActiveVideo(item.src)}
                            onBlur={() => item.kind === "video" && setActiveVideo(null)}
                            className={`group/photo w-36 shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-2 shadow-lg transition duration-300 hover:-translate-y-1 hover:rotate-0 hover:bg-white focus-visible:-translate-y-1 focus-visible:rotate-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 sm:w-40 ${index % 2 === 0 ? "-rotate-2" : "rotate-2"}`}
                          >
                            <div className="relative h-24 overflow-hidden rounded-lg bg-slate-200 transition-[height] duration-300 group-hover/photo:h-52 group-focus-visible/photo:h-52">
                              {item.kind === "photo" ? (
                                <Image
                                  src={item.src}
                                  alt={`${selectedSession.title} photo ${index + 1}`}
                                  fill
                                  sizes="160px"
                                  className="object-cover object-top transition-[object-fit] duration-300 group-hover/photo:object-contain group-focus-visible/photo:object-contain"
                                />
                              ) : (
                                <>
                                  {item.src.includes("youtube.com/embed/") ? (
                                    <iframe
                                      src={item.src}
                                      title={`${selectedSession.title} video ${index + 1}`}
                                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                      referrerPolicy="strict-origin-when-cross-origin"
                                      allowFullScreen
                                      tabIndex={copy === 0 ? 0 : -1}
                                      className="h-full w-full"
                                    />
                                  ) : (
                                    <video
                                      controls={copy === 0 && activeVideo === item.src}
                                      playsInline
                                      preload="metadata"
                                      tabIndex={copy === 0 ? 0 : -1}
                                      aria-label={`${selectedSession.title} video ${index + 1}`}
                                      className="h-full w-full object-cover object-top group-hover/photo:object-contain group-focus-visible/photo:object-contain"
                                    >
                                      <source src={item.src} type="video/mp4" />
                                      Your browser does not support the video element.
                                    </video>
                                  )}
                                  {activeVideo !== item.src && (
                                    <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                                      <span className="grid h-9 w-9 place-items-center rounded-full bg-purple-700/90 text-white shadow-lg"><Play size={15} fill="currentColor" /></span>
                                    </span>
                                  )}
                                </>
                              )}
                            </div>
                            <div className="flex items-center justify-between px-1 pb-1 pt-2">
                              <span className="text-[11px] font-medium text-slate-500">{item.kind === "video" ? "Clip" : "Moment"} {String(index + 1).padStart(2, "0")}</span>
                              <span className={`h-1.5 w-1.5 rounded-full ${item.kind === "video" ? "bg-indigo-500" : "bg-purple-300"}`} aria-hidden="true" />
                            </div>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            </div>
          </motion.section>
          </div>
        </div>
      ), document.body)}
    </>
  );
}
