import { Section } from "@/components/layout/section";
import { getContent } from "@/content";
import { Portrait } from "./portrait";

export function About() {
  const { profile, portrait } = getContent();

  return (
    <Section id="about" tone="light" labelledBy="about-heading">
      <div className="self-center md:col-span-7">
        <h2 id="about-heading">{profile.about.heading}</h2>
        <p className="mt-6 max-w-copy">{profile.about.text}</p>
      </div>
      <Portrait
        portrait={portrait}
        className="mt-10 w-full max-w-80 md:col-span-4 md:col-start-9 md:mt-0 md:max-w-none"
      />
    </Section>
  );
}
