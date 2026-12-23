import type { ComponentProps, Ref } from "react";

/** A picture with a second, empty frame showing behind it. */
export function PortraitFrame({
  backRef,
  frontRef,
  children,
  ...props
}: ComponentProps<"div"> & {
  backRef?: Ref<HTMLDivElement>;
  frontRef?: Ref<HTMLDivElement>;
}) {
  return (
    <div {...props} className="relative pr-3 pb-3">
      <div
        ref={backRef}
        className="absolute top-3 right-0 bottom-0 left-3 rounded-md border border-blue/60"
      />
      <div
        ref={frontRef}
        className="relative overflow-hidden rounded-md border border-text-muted/30 bg-white"
      >
        {children}
      </div>
    </div>
  );
}
