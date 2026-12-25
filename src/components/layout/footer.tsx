import { cacheLife } from "next/cache";
import { Suspense } from "react";
import { TextLink } from "@/components/ui/link";
import { getContent } from "@/content";
import { HideOnHome } from "./hide-on-home";

/** Cached, so pages stay static and the year still updates by itself. */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export function Footer() {
  const { profile } = getContent();
  const links = (
    <ul className="flex flex-wrap gap-x-8 gap-y-2">
      <li>
        <TextLink href={`mailto:${profile.email}`}>{profile.email}</TextLink>
      </li>
      <li>
        <TextLink href={profile.github}>GitHub</TextLink>
      </li>
      <li>
        <TextLink href={profile.linkedin}>LinkedIn</TextLink>
      </li>
    </ul>
  );

  return (
    <footer
      data-tone="dark"
      className="print:hidden border-t border-(--tone-muted)/40 py-8"
    >
      <div className="page-container flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="text-(--tone-muted)">
          © <CurrentYear /> {profile.name}
        </p>
        {/* The homepage's contact section, just above, has the same links. */}
        <Suspense fallback={links}>
          <HideOnHome>{links}</HideOnHome>
        </Suspense>
      </div>
    </footer>
  );
}
