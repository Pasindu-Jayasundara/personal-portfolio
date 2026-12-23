import { Github, ArrowUpRight } from "lucide-react";

const repositories = [
  {
    name: "Smart-Fridge",
    description: "An IoT-based solution for managing refrigerator contents with real-time monitoring.",
    language: "Java",
  },
  {
    name: "ColoShop",
    description: "An e-commerce web application for browsing, searching, and purchasing products.",
    language: "CSS",
  },
  {
    name: "ZapChatApp",
    description: "A real-time messaging mobile app with group chats, status sharing, and secure authentication.",
    language: "Java",
  },
  {
    name: "Adyapana-Student-Management-System",
    description: "Student management software for registrations, subjects, teachers, payments, and classes.",
    language: "Java",
  },
  {
    name: "nexGen-computer-shop-report",
    description: "A Java application that generates computer shop reports from database records.",
    language: "Java",
  },
  {
    name: "Cine_Vault-Online-Video-Streaming-Application",
    description: "A subscription-based web app for streaming movies and TV series.",
    language: "PHP",
  },
];

export default function GithubProjects() {
  return (
    <section className="bg-slate-950 px-5 py-20 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-purple-300">
              <Github size={15} /> Open source
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">More projects on GitHub</h2>
            <p className="mt-2 max-w-xl text-sm text-slate-400">A selection of public repositories pinned on my GitHub profile.</p>
          </div>
          <a
            href="https://github.com/Pasindu-Jayasundara"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:border-purple-300/50 hover:text-white"
          >
            Visit profile <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {repositories.map((repository) => (
            <a
              key={repository.name}
              href={`https://github.com/Pasindu-Jayasundara/${repository.name}`}
              target="_blank"
              rel="noreferrer"
              className="group rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition hover:-translate-y-0.5 hover:border-purple-300/35 hover:bg-white/[0.06]"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="break-words text-sm font-semibold leading-6 text-white">{repository.name}</h3>
                <ArrowUpRight size={16} className="mt-1 shrink-0 text-slate-500 transition group-hover:text-purple-300" />
              </div>
              <p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">{repository.description}</p>
              <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
                <span className="h-2 w-2 rounded-full bg-purple-400" />{repository.language}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
