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
        <Hero />
        <SectionDivider
          num="I"
          label="The Algorithm"
          note="Phase 01 — Tools & Stack"
        />
        <Tools />
        <SectionDivider
          num="II"
          label="The Journey"
          note="Phase 02 — Experience & Growth"
        />
        <Experience />
        <SectionDivider
          num="III"
          label="Solved Challenges"
          note="Phase 03 — Projects & Work"
        />
        <Projects />
        <SectionDivider
          num="IV"
          label="The Final Move"
          note="Phase 04 — Let's Collaborate"
        />
        <Cta />
        <SolvedState />
      </main>
      <Footer />
    </>
  );
}
