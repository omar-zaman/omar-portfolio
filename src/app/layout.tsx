import type { Metadata } from "next";
import { Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken-grotesk",
  subsets: ["latin"],
});

// Not a variable font, so the weight must be named.
const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: "400",
  // Only some project pages show code, so the others should not download it.
  preload: false,
});

export const metadata: Metadata = {
  // Titles, descriptions and canonical URLs are set by each page. A canonical
  // URL here would be inherited by pages that do not have their own.
  metadataBase: siteUrl,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${hankenGrotesk.variable} ${ibmPlexMono.variable}`}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#content"
          data-tone="dark"
          className="print:hidden fixed top-2 left-2 z-20 -translate-y-20 rounded-md px-4 py-2 focus:translate-y-0"
        >
          Skip to content
        </a>
        <Header />
        <main id="content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
