import { Navbar } from "@/components/navbar";
import { ScrollToTop } from "@/components/scroll-to-top";
import {
  AboutSection,
  AwsSection,
  BlogsSection,
  ContactSection,
  ExperienceSection,
  HeroSection,
  JourneySection,
  ProjectsSection,
  SkillsSection,
  StatsSection
} from "@/components/sections";
import { profile } from "@/data/portfolio";
import { getPublishedBlogs } from "@/lib/blogs";

export const dynamic = "force-dynamic";

export default async function Home() {
  const posts = await getPublishedBlogs(4);

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <BlogsSection posts={posts} />
        <AwsSection />
        <JourneySection />
        <ContactSection />
      </main>
      <footer className="border-t border-[var(--line)] py-8">
        <div className="container flex flex-col gap-3 text-sm font-semibold text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}. Built with Next.js, TypeScript, and Tailwind CSS.</p>
          <p>{profile.tagline}</p>
        </div>
      </footer>
      <ScrollToTop />
    </>
  );
}
