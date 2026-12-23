import { Section } from "@/components/layout/section";
import { getContent } from "@/content";
import { LayerStack } from "./layer-stack";

export function EveryLayer() {
  const { layers } = getContent().skills;

  return (
    <Section tone="dark" labelledBy="layers-heading">
      {/* 7 of the 12 page columns including their gap, so the lines reach the text. */}
      <div className="grid lg:grid-cols-[calc((100%+clamp(0.75rem,2vw,1.5rem))*7/12)_1fr]">
        <div className="lg:col-start-2 lg:pb-12">
          <h2 id="layers-heading">{layers.heading}</h2>
          <p className="mt-4 max-w-copy text-(--tone-muted)">{layers.text}</p>
        </div>
        {/*
         * On wide screens the drawing moves up by 20% of its width. Each line
         * in it then meets the top border of the matching text block.
         */}
        <div className="mt-10 max-w-xl lg:col-start-1 lg:row-start-2 lg:-mt-[20%] lg:max-w-none">
          <LayerStack />
        </div>
        <ol className="grid gap-6 sm:grid-cols-2 lg:row-start-2 lg:grid-cols-1 lg:grid-rows-4 lg:gap-0">
          {layers.items.map(({ name, text }) => (
            <li
              key={name}
              className="border-t border-(--tone-muted)/40 pt-4 lg:pb-3"
            >
              <h3>{name}</h3>
              <p className="mt-1 max-w-copy text-(--tone-muted)">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
