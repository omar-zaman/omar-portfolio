import type { ReactNode } from "react";

type SectionProps = {
  tone: "dark" | "light";
  /** Makes the section a link target, for example "work" for /#work. */
  id?: string;
  /** The id of the section's heading. */
  labelledBy?: string;
  children: ReactNode;
};

/**
 * A full-width band with a 12-column, 1200px grid inside. Children fill the
 * row by default. Use classes such as `md:col-span-7` to place them.
 */
export function Section({ tone, id, labelledBy, children }: SectionProps) {
  return (
    <section
      id={id}
      // Lets keyboard focus move here when an anchor link is followed.
      tabIndex={id ? -1 : undefined}
      aria-labelledby={labelledBy}
      data-tone={tone}
      className="py-16 outline-none md:py-24"
    >
      <div className="page-container page-grid">{children}</div>
    </section>
  );
}
