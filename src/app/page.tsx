import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import TechStack from "@/components/TechStack";
import Contact from "@/components/Contact"; // Import the new component
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <main className="relative flex flex-col overflow-hidden bg-[#030303]">
      <Hero />
      <Services />
      <Projects />
      <TechStack />
      <Contact /> 
      <CTA />
    </main>
  );
}