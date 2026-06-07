import { ThemeProvider } from "./hooks";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/Hero";
import { EducationSection } from "./components/Education";
import { ExperienceSection } from "./components/Experience";
import { ProjectsSection } from "./components/Projects";
import { SkillsSection } from "./components/Skills";
import { CertificationsSection } from "./components/Certifications";
import { Footer } from "./components/Footer";
import "./index.css";

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="portfolio-theme">
      <Navbar />
      <main>
        <HeroSection />
        <EducationSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <CertificationsSection />
      </main>
      <Footer />
    </ThemeProvider>
  );
}

export default App;
