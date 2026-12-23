import type { Diagram } from "@/content/types";
import { Copy } from "./copy";

/** Steps joined by arrows: a column on phones, a row on wider screens. */
export function FlowDiagram({ caption, steps, returnLabel }: Diagram) {
  return (
    <figure>
      <div className={returnLabel ? "relative pr-8 md:pr-0" : undefined}>
        <ol className="flex flex-col gap-10 md:flex-row">
          {steps.map(({ title, text }, i) => (
            <li
              key={title}
              className="relative flex-1 rounded-md border border-(--tone-link) bg-(--tone-raised) p-4 lg:p-5"
            >
              {i > 0 && (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 40 20"
                  className="absolute -top-10 left-4 h-5 w-10 translate-y-2.5 rotate-90 fill-none stroke-(--tone-link) stroke-2 md:top-1/2 md:-left-10 md:-translate-y-1/2 md:rotate-0"
                >
                  <path d="M5 10H34M27 4L34 10L27 16" />
                </svg>
              )}
              <p className="text-h4 font-semibold">{title}</p>
              <p className="mt-1 text-base text-(--tone-muted)">
                <Copy>{text}</Copy>
              </p>
            </li>
          ))}
        </ol>
        {returnLabel && (
          /* Runs from the last step back to the first: on the right on phones, below on wider screens. */
          <div
            aria-hidden="true"
            className="absolute top-8 right-0 bottom-8 w-8 rounded-r-md border-2 border-l-0 border-(--tone-link) md:static md:mx-[15%] md:h-10 md:w-auto md:rounded-none md:rounded-b-md md:border-t-0 md:border-l-2"
          >
            <svg
              viewBox="0 0 12 14"
              className="absolute -top-2 left-0 h-3.5 w-3 fill-none stroke-(--tone-link) stroke-2 md:hidden"
            >
              <path d="M9 1L2 7L9 13" />
            </svg>
            <svg
              viewBox="0 0 14 12"
              className="hidden h-3 w-3.5 -translate-x-2 fill-none stroke-(--tone-link) stroke-2 md:block"
            >
              <path d="M1 9L7 2L13 9" />
            </svg>
          </div>
        )}
      </div>
      {returnLabel && (
        <p className="mt-3 text-right font-semibold md:text-center">
          {returnLabel}
        </p>
      )}
      <figcaption className="mt-4 text-base text-(--tone-muted)">
        {caption}
      </figcaption>
    </figure>
  );
}
