import PortfolioHeader from "@/components/layout/PortfolioHeader";
import Blog from "@/components/sections/Blog";
import { BLOG_POSTS } from "@/constants";

export const metadata = {
  title: "Writing & Newsletters | Pasindu Jayasundara",
  description: "Articles and newsletters by Pasindu Jayasundara on AI, cloud, data, and software engineering.",
};

export default function WritingPage() {
  return (
    <div className="theme-section min-h-screen">
      <PortfolioHeader />
      <main>
        <Blog limit={BLOG_POSTS.length} showBrowseLink={false} />
      </main>
    </div>
  );
}
