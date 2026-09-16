import CubeExperience from "@/components/cube/CubeExperience";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Tools from "@/components/sections/Tools";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Cta from "@/components/sections/Cta";
import SolvedState from "@/components/sections/SolvedState";
import Doodles from "@/components/ui/Doodles";
import MarginTrail from "@/components/ui/MarginTrail";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionDivider from "@/components/ui/SectionDivider";

export default function Home() {
  return (
    <>
      <CubeExperience />
      <Header />
      <ScrollReveal />
      <main id="main-content">
        <Doodles />
        <MarginTrail />
        <Hero />
        <SectionDivider
          num="01"
          label="Projects & Work"
          note="Phase 01 // Selected Work"
        />
        <Projects />
        <SectionDivider
          num="02"
          label="Career Experience"
          note="Phase 02 // Career Journey"
        />
        <Experience />
        <SectionDivider
          num="03"
          label="Tools & Stack"
          note="Phase 03 // Craft & Stack"
        />
        <Tools />
        <SectionDivider
          num="04"
          label="Let's Connect"
          note="Phase 04 // Next Steps"
        />
        <Cta />
        <SolvedState />
      </main>
      <Footer />
    </>
  );
}
