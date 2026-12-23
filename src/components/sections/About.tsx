import { PERSONAL_INFO } from "@/constants";

const highlights = [
  "Microsoft Student Ambassador",
  "IEEE Member",
  "AIESEC / Grokbit",
  "Postman Student Expert",
  "AIESECer",
  "Freelancer",
  "Azure",
];

export default function About() {
  return (
    <section id="about" className="theme-section relative overflow-hidden px-6 py-24">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div>
          <p className="mb-4 font-mono text-sm uppercase tracking-[0.2em] text-purple-500">About me</p>
          <h2 className="text-4xl font-bold leading-tight md:text-5xl">
            Engineering useful ideas into real-world solutions.
          </h2>
        </div>

        <div>
          <p className="theme-muted mb-6 text-lg leading-relaxed">
            I&apos;m {PERSONAL_INFO.name}, a Full-Stack Software Engineer with over three years of hands-on experience across web and mobile development, backend systems, APIs, and cloud architecture. I completed Full-Stack Software Engineering studies through Birmingham City University and Java Institute, and I&apos;m currently studying Information and Communication Technology at the University of Ruhuna.
          </p>
          <p className="theme-muted mb-8 text-lg leading-relaxed">
            I build scalable, production-ready systems including ERP platforms, e-commerce products, AI-powered applications, and notification systems. My strengths include REST APIs, GraphQL, authentication, database design, and system optimization. I enjoy leading projects and working with teams to deliver software that meets real business needs.
          </p>
          <div className="flex flex-wrap gap-3">
            {highlights.map((item) => (
              <span key={item} className="theme-chip rounded-full border px-4 py-2 text-sm">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
