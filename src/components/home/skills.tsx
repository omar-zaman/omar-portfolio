import { Section } from "@/components/layout/section";
import { getContent } from "@/content";

export function Skills() {
  const { heading, groups } = getContent().skills;
  const layers = groups.filter(({ name }) => name !== "Across every layer");
  const shared = groups.filter(({ name }) => name === "Across every layer");

  return (
    <Section tone="light" labelledBy="skills-heading">
      <h2 id="skills-heading">{heading}</h2>

      <div className="mt-10 border-b border-text-muted/30 lg:col-span-9">
        {layers.map(({ name, items }) => (
          <div
            key={name}
            className="border-t border-text-muted/30 py-5 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-6"
          >
            <h3>{name}</h3>
            <ul className="mt-1 flex flex-wrap gap-x-7 gap-y-1 sm:mt-0.5">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* On wide screens this column runs beside all four rows. */}
      {shared.map(({ name, items }) => (
        <div
          key={name}
          className="mt-8 rounded-md border border-text-muted/30 bg-white p-5 lg:col-span-3 lg:mt-10"
        >
          <h3>{name}</h3>
          <ul className="mt-2 space-y-1">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </Section>
  );
}
