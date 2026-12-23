import { getContent } from "@/content";
import { shareImage } from "@/lib/share-image";

export const contentType = "image/png";

export default function Image() {
  const { name, headline } = getContent().profile;
  return shareImage({ title: name, line: headline });
}
