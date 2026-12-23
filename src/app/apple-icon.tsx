import { iconImage } from "@/lib/icon-image";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Square, because iOS rounds the corners itself. */
export default function AppleIcon() {
  return iconImage(size.width, { rounded: false });
}
