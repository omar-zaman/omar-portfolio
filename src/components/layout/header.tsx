import { ButtonLink } from "@/components/ui/button";
import { TextLink } from "@/components/ui/link";
import { getContent } from "@/content";
import { MobileMenu } from "./mobile-menu";

// The # links start with "/" so they also work from pages other than home.
const links = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/contact" },
];
const resume = { label: "Résumé", href: "/resume" };

/** Solid ink, so it stays readable over both dark and light sections. */
export function Header() {
  const { profile } = getContent();

  return (
    <header
      data-tone="dark"
      className="print:hidden sticky top-0 z-10 h-(--header-height) border-b border-(--tone-muted)/40"
    >
      <div className="page-container flex h-full items-center justify-between">
        <TextLink variant="nav" href="/" className="py-2 text-h4 font-semibold">
          {profile.name}
        </TextLink>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {links.map(({ label, href }) => (
              <li key={href}>
                <TextLink variant="nav" href={href} className="py-2">
                  {label}
                </TextLink>
              </li>
            ))}
            <li>
              <ButtonLink variant="secondary" href={resume.href}>
                {resume.label}
              </ButtonLink>
            </li>
          </ul>
        </nav>

        <MobileMenu>
          <nav aria-label="Main" className="page-container py-3">
            <ul>
              {[...links, resume].map(({ label, href }) => (
                <li key={href}>
                  <TextLink variant="nav" href={href} className="block py-3">
                    {label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </nav>
        </MobileMenu>
      </div>
    </header>
  );
}
