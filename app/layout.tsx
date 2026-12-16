import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import { Intro } from "@/components/site/intro";
import { CommandMenu } from "@/components/site/command-menu";
import { MotionPrefs } from "@/components/site/motion-toggle";
import { getProfile } from "@/lib/content";
import { getProjects } from "@/lib/projects";
import { siteUrl } from "@/lib/site";
import "./globals.css";

// Headings and display type. Self-hosted: scripts/fetch-fonts.mjs fetches the file before dev and build
const cabinet = localFont({
  // Static weights (the same size as the variable file, and immune to engines that drop font variations).
  // There's no 600: headings set at 600 take Bold, as the browser's weight matching does
  src: [
    { path: "./fonts/CabinetGrotesk-Medium.woff2", weight: "500" },
    { path: "./fonts/CabinetGrotesk-Bold.woff2", weight: "700" },
  ],
  variable: "--font-cabinet",
  display: "swap",
});

// The same files again for the intro's name, with display: block. The page's headings swap (text first,
// in a fallback); the intro is one huge word on an empty screen, so it waits for its font (preloaded,
// usually in by first paint) instead of flashing in a fallback. Same URLs, so nothing extra downloads.
const cabinetIntro = localFont({
  src: [{ path: "./fonts/CabinetGrotesk-Bold.woff2", weight: "700" }],
  variable: "--font-cabinet-intro",
  display: "block",
});

// Body text, buttons and labels
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Samuel Ekwenze, product designer and design engineer",
    template: "%s | Samuel Ekwenze",
  },
  description:
    "Lagos-based product designer moving into design engineering. AI products, immigration, legal, edtech and health tech, designed with care and shipped in code.",
  openGraph: { type: "website", siteName: "Samuel Ekwenze", locale: "en" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: "#0f1115",
};

/*
  Runs before first paint:
  1. Theme: the visitor's saved choice, else dark (the site's home look). No flash of the wrong theme.
  2. Intro: plays on every full page load (client-side navigation never remounts it).
  3. Motion: data-motion="reduce" from the site's motion toggle if used, else the OS setting.
*/
const bootScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t='dark'}d.dataset.theme=t}catch(e){d.dataset.theme='dark'}d.dataset.intro='play';var m=null;try{m=localStorage.getItem('motion')}catch(e){}if(m==='reduce'||(m!=='full'&&matchMedia('(prefers-reduced-motion: reduce)').matches)){d.dataset.motion='reduce'}})()`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [profile, projects] = await Promise.all([getProfile(), getProjects()]);

  return (
    <html lang="en" suppressHydrationWarning className={`${cabinet.variable} ${cabinetIntro.variable} ${geist.variable} ${jetbrains.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{`.intro{display:none!important}@media (prefers-reduced-motion: reduce){*,::before,::after{animation:none!important;transition:none!important}}`}</style>
        </noscript>
      </head>
      <body className="min-h-svh antialiased">
        <a
          href="#main"
          className="sr-only rounded-full bg-ink px-4 py-2 text-small text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300]"
        >
          Skip to content
        </a>
        <MotionPrefs>
          <Intro name={profile.name} />
          {children}
          <CommandMenu
            email={profile.email}
            work={projects.map((p) => ({ slug: p.slug, title: p.title, summary: p.summary }))}
          />
        </MotionPrefs>
      </body>
    </html>
  );
}
