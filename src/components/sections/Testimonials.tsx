import { Quote } from "lucide-react";

const feedback = [
  {
    quote: "This session is well organized and all the discussed contents are clear and got a good hand on experience.",
    session: "Microsoft Entra ID",
    featured: true,
  },
  {
    quote: "It was really engaging session and learned alot",
    session: "Microsoft Entra ID",
  },
  {
    quote: "Good session looking forward to continue with mern stack session if possible",
    session: "MERN Stack",
  },
  {
    quote: "Overall session was very clear for me. Thank you for this valuable session.",
    session: "Azure Web Pub/Sub",
  },
  {
    quote: "This was a really good and useful session. Thank you for sharing your knowledge.",
    session: "SLTC workshop",
  },
  {
    quote: "Today session is very important session. Sir uses a uniqe method to teach therefore everyone can understand esaily. Thank you",
    session: "MERN Stack",
  },
];

export default function Testimonials() {
  return (
    <section aria-labelledby="feedback-title" className="theme-section relative overflow-hidden px-6 py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-12 h-72 w-72 rounded-full bg-purple-500/[0.07] blur-3xl" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-12 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="mb-3 font-mono text-sm uppercase tracking-[0.18em] text-purple-500">Attendee feedback</p>
            <h2 id="feedback-title" className="mb-4 text-4xl font-bold tracking-tight text-glow md:text-5xl">From the room</h2>
            <p className="theme-muted max-w-2xl text-lg">A few notes shared after the workshops and sessions.</p>
          </div>
          <div className="theme-border inline-flex items-center gap-3 self-start rounded-xl border px-4 py-3 md:self-end">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-500/10 text-purple-500"><Quote size={18} aria-hidden="true" /></span>
            <span className="theme-muted text-sm">Shared anonymously</span>
          </div>
        </div>

        <div className="feedback-marquee" role="region" aria-label="Session attendee feedback. The cards pause when hovered.">
          <div className="feedback-marquee-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="feedback-marquee-group" aria-hidden={copy === 1}>
                {feedback.map((item, index) => (
                  <figure
                    key={`${copy}-${item.session}-${index}`}
                    className="theme-card group relative flex min-h-52 w-[min(82vw,390px)] flex-none flex-col justify-between overflow-hidden rounded-2xl border p-6 transition duration-300 hover:border-purple-400/50"
                  >
                    <div aria-hidden="true" className="absolute right-5 top-2 select-none font-serif text-7xl leading-none text-purple-500/[0.09]">“</div>
                    <blockquote className="relative z-10 font-medium leading-relaxed text-lg">
                      “{item.quote}”
                    </blockquote>
                    <figcaption className="theme-border theme-subtle mt-8 flex items-center gap-3 border-t pt-4 text-xs font-mono uppercase tracking-[0.12em]">
                      <span className="h-1.5 w-1.5 rounded-full bg-purple-500" />
                      {item.session} attendee
                    </figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
