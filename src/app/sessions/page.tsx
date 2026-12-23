import Link from "next/link";
import { SESSIONS } from "@/constants";
import SessionCollection from "@/components/sections/SessionCollection";
import PortfolioHeader from "@/components/layout/PortfolioHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Past Sessions and Workshops",
  description: "Explore Pasindu Jayasundara's workshops and talks on Azure, cloud computing, web development, identity, and AI.",
  alternates: { canonical: "/sessions" },
  openGraph: {
    title: "Past Sessions and Workshops | Pasindu Jayasundara",
    description: "Explore workshops and talks on Azure, cloud computing, web development, identity, and AI.",
    url: "/sessions",
    images: ["/images/og-cover.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Past Sessions and Workshops | Pasindu Jayasundara",
    description: "Explore workshops and talks on Azure, cloud computing, web development, identity, and AI.",
    images: ["/images/og-cover.png"],
  },
};

export default function SessionsPage() {
  const pastSessions = SESSIONS.slice(1);

  return (
    <div className="theme-section min-h-screen">
      <PortfolioHeader />
      <main className="px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-32">
        <div className="mx-auto max-w-7xl">
          <Link href="/#sessions" className="theme-muted mb-10 inline-flex items-center gap-2 text-sm hover:text-purple-400">
            <span aria-hidden="true">&lt;-</span> Back to portfolio
          </Link>
          <p className="mb-3 font-mono text-sm uppercase tracking-[0.18em] text-purple-500">Events &amp; sessions</p>
          <h1 className="theme-strong mb-4 text-4xl font-bold md:text-6xl">Past sessions</h1>
          <p className="theme-muted mb-12 max-w-2xl text-lg">
            Browse previous workshops and talks. Select a session to see its details and photo gallery.
          </p>
          <SessionCollection sessions={pastSessions} />
        </div>
      </main>
    </div>
  );
}
