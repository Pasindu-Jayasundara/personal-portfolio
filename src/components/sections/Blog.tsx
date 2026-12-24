"use client";

import { BLOG_POSTS, BLOG_PROFILES } from "@/constants";
import AmbientParticles from "@/components/ui/AmbientParticles";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const Blog = ({ limit = 2, showBrowseLink = true }: { limit?: number; showBrowseLink?: boolean }) => {
  const visiblePosts = BLOG_POSTS.slice(0, limit);

  return (
    <section id="blog" className="theme-section-alt relative overflow-hidden px-6 py-24">
      <AmbientParticles count={36} />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-slate-300/50 pb-8 sm:flex-row sm:items-end dark:border-white/10">
          <div>
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-purple-500">Field notes / published work</p>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-glow text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">Writing &amp; Newsletters</h2>
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {BLOG_PROFILES.map((profile) => (
                <a
                  key={profile.name}
                  href={profile.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${profile.name} profile`}
                  title={profile.name}
                  className="theme-border inline-flex h-11 w-11 items-center justify-center rounded-full border transition-all hover:-translate-y-0.5 hover:border-purple-500 hover:shadow-md"
                >
                  <Image src={profile.icon} alt="" width={24} height={24} className="h-6 w-6 object-contain" />
                </a>
              ))}
            </div>
          </div>
          {showBrowseLink && BLOG_POSTS.length > limit && (
            <Link href="/writing" className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#7342E2] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-purple-500/20 transition hover:-translate-y-0.5 hover:bg-[#6233CB] sm:self-end">
              Browse all writing <ArrowUpRight size={15} />
            </Link>
          )}
        </div>

        <div className="mx-auto max-w-6xl">
          {visiblePosts.map((post, index) => (
            <motion.a
              key={post.link}
              href={post.link}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ x: 5 }}
              transition={{ duration: 0.3 }}
              viewport={{ once: true }}
              className="group grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 border-b border-slate-300/50 py-6 sm:grid-cols-[4rem_minmax(0,1fr)_minmax(10rem,0.35fr)_auto] sm:items-center sm:gap-6 sm:py-7 dark:border-white/10"
            >
              <span className="hidden font-mono text-lg text-slate-400 transition-colors group-hover:text-purple-500 sm:block">{String(index + 1).padStart(2, "0")}</span>
              <div className="min-w-0">
                <span className="mb-2 block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-purple-500 sm:text-xs">
                  {post.source}{post.date ? ` / ${post.date}` : ""}
                </span>
                <h3 className="text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-purple-600 dark:text-white dark:group-hover:text-purple-300 sm:text-2xl">
                  {post.title}
                </h3>
                <p className="theme-muted mt-2 line-clamp-2 text-sm leading-6">{post.excerpt}</p>
              </div>
              <span className={`relative hidden w-full items-center justify-center overflow-hidden rounded-xl px-4 text-center text-sm font-bold leading-tight sm:flex ${post.image ? "aspect-video bg-transparent" : "blog-art min-h-[5.5rem]"}`}>
                {post.image ? (
                  <Image src={post.image} alt={`${post.cover} newsletter artwork`} fill sizes="160px" className="object-contain" />
                ) : post.cover}
              </span>
              <span className="grid h-10 w-10 place-items-center rounded-full border border-slate-300 text-slate-500 transition group-hover:border-purple-500 group-hover:bg-purple-600 group-hover:text-white dark:border-white/15">
                <ArrowUpRight size={18} />
              </span>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Blog;
