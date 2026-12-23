import PortfolioHeader from "@/components/layout/PortfolioHeader";
import Blog from "@/components/sections/Blog";
import { BLOG_POSTS } from "@/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing on AI, Cloud, Data, and Software Engineering",
  description: "Read Pasindu Jayasundara's articles and LinkedIn newsletters about agentic AI, Microsoft Semantic Kernel, Azure, Supabase GraphQL, and Power BI.",
  alternates: { canonical: "/writing" },
  openGraph: {
    title: "Writing on AI, Cloud, Data, and Software Engineering | Pasindu Jayasundara",
    description: "Articles and newsletters on agentic AI, Semantic Kernel, Azure, Supabase GraphQL, and Power BI.",
    url: "/writing",
    images: ["/images/og-cover.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Writing on AI, Cloud, Data, and Software Engineering | Pasindu Jayasundara",
    description: "Articles and newsletters on agentic AI, Semantic Kernel, Azure, Supabase GraphQL, and Power BI.",
    images: ["/images/og-cover.png"],
  },
};

export default function WritingPage() {
  return (
    <div className="theme-section min-h-screen">
      <PortfolioHeader />
      <main>
        <h1 className="sr-only">Writing and newsletters by Pasindu Jayasundara</h1>
        <Blog limit={BLOG_POSTS.length} showBrowseLink={false} />
      </main>
    </div>
  );
}
