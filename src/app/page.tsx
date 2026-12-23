import { About } from "@/components/home/about";
import { Contact } from "@/components/home/contact";
import { EveryLayer } from "@/components/home/every-layer";
import { Experience } from "@/components/home/experience";
import { Hero } from "@/components/home/hero";
import { SelectedWork } from "@/components/home/selected-work";
import { Skills } from "@/components/home/skills";

export default function HomePage() {
  return (
    <>
      <Hero />
      <EveryLayer />
      <SelectedWork />
      <Experience />
      <Skills />
      <About />
      <Contact />
    </>
  );
}
