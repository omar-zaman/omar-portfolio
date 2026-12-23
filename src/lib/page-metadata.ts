import type { Metadata } from "next";
import { getContent } from "@/content";
import { shareImageSize } from "./share-image-size";

const { profile } = getContent();

/** Drawn by src/app/opengraph-image.tsx. */
export const homeImage = {
  url: "/opengraph-image",
  alt: `${profile.name}. ${profile.headline}.`,
};

/** Everything a page needs for search results and shared links. */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image: { url: string; alt: string };
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: profile.name,
      type: "website",
      // Named here, because the file convention cannot give each project its own alt text.
      images: { ...image, ...shareImageSize, type: "image/png" },
    },
    twitter: { card: "summary_large_image" },
  };
}
