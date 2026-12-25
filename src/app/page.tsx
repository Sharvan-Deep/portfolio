import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { isResumePdfAvailable } from "@/lib/resume";

export default function HomePage() {
  const resumePdfAvailable = isResumePdfAvailable();

  return (
    <>
      <Navbar resumePdfAvailable={resumePdfAvailable} />
      <main id="main-content" className="flex-1">
        <HeroSection resumePdfAvailable={resumePdfAvailable} />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <AchievementsSection />
        <EducationSection />
        <ContactSection resumePdfAvailable={resumePdfAvailable} />
      </main>
      <Footer />
    </>
  );
}
