import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import MarqueeText from "@/components/marquee-text";
import AboutSection from "@/components/about-section";
import ProjectsSection from "@/components/projects-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="bg-background">
      <Header />
      <HeroSection />
      <MarqueeText text="#aBOUT mE" />
      <AboutSection />
      <MarqueeText text="#Projects" />
      <ProjectsSection />
      <MarqueeText text="#The End" />
      <Footer />
    </div>
  );
}
