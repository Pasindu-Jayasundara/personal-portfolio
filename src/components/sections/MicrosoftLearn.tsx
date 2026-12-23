import { ArrowUpRight, Award, BookOpenCheck, GraduationCap } from "lucide-react";
import { PERSONAL_INFO } from "@/constants";

const learnLinks = [
  {
    label: "Achievements",
    description: "Badges, trophies, and completed training modules",
    href: `${PERSONAL_INFO.microsoftLearn}achievements`,
    icon: Award,
  },
  {
    label: "Credentials",
    description: "Microsoft certifications and Applied Skills",
    href: `${PERSONAL_INFO.microsoftLearn}credentials`,
    icon: GraduationCap,
  },
  {
    label: "Activity",
    description: "Recent learning activity on Microsoft Learn",
    href: `${PERSONAL_INFO.microsoftLearn}activity`,
    icon: BookOpenCheck,
  },
];

const credentials = [
  { title: "Streamline business workflows with AI chat", awardedOn: "July 2, 2026" },
  { title: "Generate reports with AI research agents", awardedOn: "March 15, 2026" },
];

const recentAchievements = [
  { title: "Describe the core architectural components of Azure", date: "Nov 15, 2026", kind: "Module badge" },
  { title: "Explore the analytics process that turns data into insights", date: "Oct 22, 2026", kind: "Module badge" },
  { title: "Get started with Microsoft Copilot Studio", date: "Jul 1, 2026", kind: "Module badge" },
  { title: "Copilot Foundations", date: "Jul 1, 2026", kind: "Learning path trophy" },
  { title: "Enhance agents with autonomous capabilities", date: "Jul 1, 2026", kind: "Learning path trophy" },
  { title: "Make your agent autonomous in Copilot Studio", date: "Jul 1, 2026", kind: "Module badge" },
  { title: "Use tools in Copilot Studio", date: "Jul 1, 2026", kind: "Module badge" },
  { title: "Build an initial agent with Microsoft Copilot Studio", date: "Jun 29, 2026", kind: "Module badge" },
  { title: "Introduction to Azure Bot Service and Bot Framework Composer", date: "Jun 28, 2026", kind: "Module badge" },
  { title: "Build approval flows with Power Automate", date: "Jun 24, 2026", kind: "Module badge" },
  { title: "Use AI Builder in Power Automate", date: "Jun 24, 2026", kind: "Module badge" },
  { title: "Get started with AI Builder", date: "Jun 24, 2026", kind: "Module badge" },
];

export default function MicrosoftLearn() {
  return (
    <section className="theme-section-alt px-5 py-20 sm:px-8 lg:px-12">
      <div className="theme-card-solid theme-border mx-auto max-w-6xl rounded-3xl border p-6 sm:p-9">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-purple-600 dark:text-purple-300">Learning & credentials</p>
            <h2 className="theme-strong text-3xl font-bold tracking-tight sm:text-4xl">Microsoft Learn</h2>
            <p className="theme-muted mt-2 max-w-xl text-sm leading-6">
              Explore my Microsoft Learn achievements, credentials, and training activity on my public profile.
            </p>
          </div>
          <a
            href={PERSONAL_INFO.microsoftLearn}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#7342E2] px-4 py-2.5 text-sm font-medium text-white shadow-md shadow-purple-500/20 transition hover:bg-[#6233CB]"
          >
            Open Learn profile <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="mt-7 grid gap-3 md:grid-cols-3">
          {learnLinks.map(({ label, description, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="theme-card-solid theme-border group flex items-start gap-3 rounded-2xl border p-4 transition hover:-translate-y-0.5 hover:border-purple-400 hover:shadow-md"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-purple-500/10 text-purple-700 dark:text-purple-300"><Icon size={19} /></span>
              <span className="min-w-0 flex-1">
                <span className="theme-strong flex items-center justify-between gap-2 text-sm font-semibold">
                  {label}<ArrowUpRight size={14} className="theme-subtle transition group-hover:text-purple-500" />
                </span>
                <span className="theme-muted mt-1 block text-xs leading-5">{description}</span>
              </span>
            </a>
          ))}
        </div>
        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          {[
            { value: "152,400", label: "Learn XP" },
            { value: "Level 10", label: "Current level" },
            { value: "121", label: "Achievements" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-[#7342E2] px-5 py-4 text-white">
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="mt-1 text-xs text-purple-100">{stat.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h3 className="theme-strong text-lg font-semibold">Active credentials</h3>
            <p className="theme-muted mt-1 text-xs">Applied Skills credentials from the export</p>
            <div className="mt-3 space-y-2">
              {credentials.map((credential) => (
                <a
                  key={credential.title}
                  href={`${PERSONAL_INFO.microsoftLearn}credentials`}
                  target="_blank"
                  rel="noreferrer"
                  className="theme-card-solid theme-border block rounded-xl border p-4 transition hover:border-purple-400"
                >
                  <p className="theme-strong text-sm font-semibold leading-5">{credential.title}</p>
                  <p className="theme-muted mt-1 text-xs">Awarded {credential.awardedOn}</p>
                </a>
              ))}
            </div>
          </div>
          <div>
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h3 className="theme-strong text-lg font-semibold">Recent achievements</h3>
                <p className="theme-muted mt-1 text-xs">12 most recent from 121 exported achievements</p>
              </div>
              <a href={`${PERSONAL_INFO.microsoftLearn}achievements`} target="_blank" rel="noreferrer" className="text-xs font-semibold text-purple-700 hover:text-purple-900 dark:text-purple-300 dark:hover:text-purple-200">
                View all on Learn
              </a>
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {recentAchievements.map((achievement) => (
                <div key={achievement.title} className="theme-card-solid theme-border rounded-xl border p-3">
                  <p className="theme-strong text-sm font-medium leading-5">{achievement.title}</p>
                  <p className="theme-muted mt-2 text-[11px]">{achievement.kind} | {achievement.date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
