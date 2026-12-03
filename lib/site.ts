/**
 * Public URL, for the sitemap, robots.txt and the share images. NEXT_PUBLIC_SITE_URL wins (set it once a
 * custom domain is bought); on Vercel it's otherwise the project's production address, which Vercel sets
 * at build time. Without either (a local build) it's localhost.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const nav = [
  { href: "/", label: "Home", match: (p: string) => p === "/" },
  { href: "/projects", label: "Projects", match: (p: string) => p.startsWith("/projects") || p.startsWith("/work") },
  { href: "/about", label: "About Me", match: (p: string) => p.startsWith("/about") },
  { href: "/#contact", label: "Contact", match: () => false },
] as const;

/** Opens the command menu from anywhere (header button, footer hint, mobile menu) */
export const OPEN_COMMAND_MENU = "command-menu:open";
/** Fired when the intro curtain has lifted, so the hero can play its entrance */
export const INTRO_DONE = "intro:done";
