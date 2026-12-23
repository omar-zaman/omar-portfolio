import { Section } from "@/components/layout/section";
import { getContent } from "@/content";
import { LayerExplorer } from "./layer-explorer";

export function EveryLayer() {
  const { layers } = getContent().skills;

  return (
    <Section tone="dark" labelledBy="layers-heading">
      <LayerExplorer
        items={layers.items}
        intro={
          <>
            <h2 id="layers-heading">{layers.heading}</h2>
            <p className="mt-4 max-w-copy text-(--tone-muted)">{layers.text}</p>
          </>
        }
      />
    </Section>
  );
}
