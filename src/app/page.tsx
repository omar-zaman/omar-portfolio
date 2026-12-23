import { About } from "@/components/home/about";
import { Contact } from "@/components/home/contact";
import { EveryLayer } from "@/components/home/every-layer";
import { Experience } from "@/components/home/experience";
import { Hero } from "@/components/home/hero";
import { SelectedWork } from "@/components/home/selected-work";
import { Skills } from "@/components/home/skills";
import { JsonLd } from "@/components/layout/json-ld";
import { getContent } from "@/content";
import { homeImage, pageMetadata } from "@/lib/page-metadata";
import { profilePageData } from "@/lib/structured-data";

const { meta } = getContent().profile;

export const metadata = pageMetadata({
  title: meta.homeTitle,
  description: meta.homeDescription,
  path: "/",
  image: homeImage,
});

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
      <JsonLd data={profilePageData()} />
    </>
  );
}
