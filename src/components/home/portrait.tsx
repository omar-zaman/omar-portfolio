import Image from "next/image";
import type { Portrait as PortraitConfig } from "@/content/types";
import { PortraitModel } from "./portrait-model";
import { PortraitPhoto } from "./portrait-photo";

/**
 * The photo of Omar, or a 3D scan that replaces it once loaded. Everything
 * about it is set in src/content/portrait.ts.
 */
export function Portrait({
  portrait,
  className,
}: {
  portrait: PortraitConfig;
  className?: string;
}) {
  const { mode, photo, alt, ...model } = portrait;
  const image = (
    <Image
      src={photo}
      alt={alt}
      width={975}
      height={1300}
      sizes="(min-width: 1240px) 378px, (min-width: 768px) 33vw, 308px"
      className="block h-auto w-full"
    />
  );

  return (
    <div className={className}>
      {mode === "photo" ? (
        <PortraitPhoto>{image}</PortraitPhoto>
      ) : (
        <PortraitModel mode={mode} {...model}>
          {image}
        </PortraitModel>
      )}
    </div>
  );
}
