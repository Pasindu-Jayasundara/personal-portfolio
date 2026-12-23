import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import GithubProjects from "@/components/sections/GithubProjects";
import MicrosoftLearn from "@/components/sections/MicrosoftLearn";
import Sessions from "@/components/sections/Sessions";
import Testimonials from "@/components/sections/Testimonials";
import Blog from "@/components/sections/Blog";
import SkillsAndContact from "@/components/sections/SkillsAndContact";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <GithubProjects />
        <MicrosoftLearn />
        <Sessions />
        <Testimonials />
        <Blog />
        <SkillsAndContact />
      </main>
    </div>
  );
}
