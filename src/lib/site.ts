const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** The public address of the site. See .env.example. */
export const siteUrl = new URL(
  // `||`, because an empty variable counts as missing.
  process.env.NEXT_PUBLIC_SITE_URL ||
    // Vercel gives the host without "https://".
    (vercelHost ? `https://${vercelHost}` : "http://localhost:3000"),
);

export const absoluteUrl = (path: string) => new URL(path, siteUrl).href;
