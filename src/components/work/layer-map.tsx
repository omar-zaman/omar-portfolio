import { getContent, type LayerName } from "@/content";

/* The homepage slab at 30% size. Corners are measured from its back corner. */
const LEFT = "-62,23";
const FRONT = "34,59";
const RIGHT = "96,36";
const THICKNESS = 6;
const STEP = 40;

const list = new Intl.ListFormat("en-GB");

/** The four slabs, with the layers Omar worked on filled in. For dark sections. */
export function LayerMap({ worked }: { worked: LayerName[] }) {
  const layers = getContent().skills.layers.items;

  return (
    <>
      <h2 id="layer-map-heading" className="text-h3">
        Layers I worked on
      </h2>
      <p className="mt-2 max-w-copy text-(--tone-muted)">
        {list.format(worked)}, filled in below.
      </p>
      {/* Hidden from screen readers, because the sentence above says the same. */}
      <svg
        viewBox="0 0 264 190"
        aria-hidden="true"
        focusable="false"
        className="mt-6 block w-66 max-w-full"
      >
        {/* Drawn from the bottom up, so each slab covers the one below it. */}
        {layers
          .map(({ name }, i) => {
            const filled = worked.includes(name);
            return (
              <g key={name} transform={`translate(64 ${2 + i * STEP})`}>
                <g
                  strokeLinejoin="round"
                  className={
                    filled
                      ? "fill-blue-light stroke-ink"
                      : "fill-ink stroke-text-inverse-muted"
                  }
                >
                  <path
                    d={`M${LEFT}L${FRONT}L${RIGHT}v${THICKNESS}L34,${59 + THICKNESS}L-62,${23 + THICKNESS}Z`}
                  />
                  <polygon points={`0,0 ${RIGHT} ${FRONT} ${LEFT}`} />
                </g>
                <text
                  x="112"
                  y="44"
                  className={
                    filled
                      ? "fill-text-inverse text-base font-semibold"
                      : "fill-text-inverse-muted text-base"
                  }
                >
                  {name}
                </text>
              </g>
            );
          })
          .reverse()}
      </svg>
    </>
  );
}
