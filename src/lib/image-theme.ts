import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Generated images cannot read globals.css, so its tokens are repeated here. */
export const colors = {
  ink: "#151b25",
  inkRaised: "#1e2633",
  textInverse: "#edf1f6",
  textInverseMuted: "#a3afbf",
  blue: "#2a5792",
  blueLight: "#8db4e8",
  amber: "#e5a443",
};

const font = (file: string) =>
  readFile(join(process.cwd(), "assets/fonts", file));

const [regular, semiBold] = await Promise.all([
  font("HankenGrotesk-Regular.ttf"),
  font("HankenGrotesk-SemiBold.ttf"),
]);

/** The site's font as TTF, because next/og cannot use the files from next/font. */
export const fonts = [
  { name: "Hanken Grotesk", data: regular, weight: 400 as const },
  { name: "Hanken Grotesk", data: semiBold, weight: 600 as const },
];
