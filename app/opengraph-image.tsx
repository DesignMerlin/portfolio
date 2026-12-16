import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Samuel Ekwenze, product designer and design engineer in Lagos, open to full-time roles";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The site's own palette: the intro's letter colours for the first name, the paper and ink tokens
const LETTERS = ["#e4572e", "#7c4ddb", "#3b6cf6", "#0ea5a4", "#22a35a", "#d63d8f"];
const PAPER = "#f2f3f5";
const INK = "#111318";
const INK_2 = "#565b66";
const SIGNAL = "#1a7f52";
const DOMAINS = ["AI products", "Immigration tech", "Legal tech", "Edtech"];
const TAGLINE = ["I design calm products for high-stakes", "moments, and build them too."];
// next/og's layout widens some ordinary spaces (one gap in a line comes out double). Lines here are set
// by hand, so they can use no-break spaces, which it spaces evenly
const nb = (t: string) => t.replace(/ /g, String.fromCharCode(160));

/**
 * The link-share card (LinkedIn, X, WhatsApp, iMessage). Built from the site's own pieces so it reads as
 * the same object: Cabinet Grotesk with the intro's coloured first name, Geist for the rest, the dot-grid
 * paper, a photo pinned like a print with a candy tag stuck on it (the hero's tag pile), and the rope
 * carousel's flat chips. Rendered once at build. Fonts are OTF/TTF because next/og can't read woff2.
 */
export default async function OpengraphImage() {
  const root = process.cwd();
  const [cabinet, geist, geistMedium, photo] = await Promise.all([
    readFile(join(root, "app/fonts/CabinetGrotesk-Bold.otf")),
    readFile(join(root, "app/og-fonts/Geist-Regular.ttf")),
    readFile(join(root, "app/og-fonts/Geist-Medium.ttf")),
    // The hero photo at 2x the card's size (made from hero-photo.jpg; small enough to embed)
    readFile(join(root, "public/me/og-photo.jpg")),
  ]);
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: PAPER,
          backgroundImage: "radial-gradient(rgba(17,19,24,0.11) 1.5px, transparent 1.5px)",
          backgroundSize: "26px 26px",
          color: INK,
          fontFamily: "Geist",
        }}
      >
        {/* A soft wash of the first name's colours behind the photo, so the right side has some warmth */}
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -80,
            width: 720,
            height: 720,
            borderRadius: 720,
            background: "radial-gradient(circle, rgba(124,77,219,0.16), rgba(59,108,246,0.08) 45%, rgba(242,243,245,0) 70%)",
          }}
        />

        {/* Left: who, what, where */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 0 60px 72px", width: 760 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 24, fontWeight: 500, color: INK_2 }}>
            <div style={{ width: 12, height: 12, borderRadius: 12, background: SIGNAL, boxShadow: "0 0 0 6px rgba(26,127,82,0.14)" }} />
            {nb("Open to full-time roles, remote or relocation")}
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontFamily: "Cabinet", fontWeight: 700, fontSize: 128, lineHeight: 0.92 }}>
              {[..."Samuel"].map((ch, i) => (
                <span key={i} style={{ color: LETTERS[i % LETTERS.length], marginRight: -3 }}>
                  {ch}
                </span>
              ))}
            </div>
            <div style={{ display: "flex", fontFamily: "Cabinet", fontWeight: 700, fontSize: 128, lineHeight: 0.98, letterSpacing: -3 }}>Ekwenze</div>
            <div style={{ display: "flex", flexDirection: "column", marginTop: 28, fontSize: 34, lineHeight: 1.28, color: INK_2 }}>
              {TAGLINE.map((l) => (
                <span key={l}>{nb(l)}</span>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            {DOMAINS.map((d) => (
              <div
                key={d}
                style={{
                  display: "flex",
                  alignItems: "center",
                  height: 44,
                  padding: "0 20px",
                  borderRadius: 44,
                  background: "rgba(17,19,24,0.06)",
                  fontSize: 22,
                  fontWeight: 500,
                  color: INK_2,
                }}
              >
                {nb(d)}
              </div>
            ))}
          </div>
        </div>

        {/* Right: the photo, pinned like a print, slightly turned, with a tag stuck to its corner */}
        <div style={{ display: "flex", position: "absolute", right: 86, top: 92 }}>
          <div
            style={{
              display: "flex",
              padding: 12,
              background: "#ffffff",
              borderRadius: 34,
              transform: "rotate(3deg)",
              boxShadow: "0 2px 4px rgba(17,19,24,0.06), 0 30px 60px -24px rgba(17,19,24,0.45)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img */}
            <img src={photoSrc} width={312} height={390} alt="" style={{ borderRadius: 24, objectFit: "cover" }} />
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              position: "absolute",
              left: -54,
              bottom: 34,
              height: 58,
              padding: "0 24px",
              borderRadius: 58,
              background: "#fde68a",
              color: "#5b3b00",
              fontSize: 26,
              fontWeight: 500,
              transform: "rotate(-7deg)",
              boxShadow: "inset 0 2px 0 rgba(255,255,255,0.7), 0 14px 26px -12px rgba(91,59,0,0.45)",
            }}
          >
            {nb("Hi, I'm Psalmuhel")}
          </div>
          <div
            style={{
              display: "flex",
              position: "absolute",
              right: -26,
              top: 26,
              height: 46,
              alignItems: "center",
              padding: "0 18px",
              borderRadius: 46,
              background: "#c7f0d8",
              color: "#0f4d2f",
              fontSize: 21,
              fontWeight: 500,
              transform: "rotate(9deg)",
              boxShadow: "inset 0 2px 0 rgba(255,255,255,0.7), 0 12px 22px -12px rgba(15,77,47,0.5)",
            }}
          >
            {nb("Lagos, WAT")}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Cabinet", data: cabinet, weight: 700, style: "normal" },
        { name: "Geist", data: geist, weight: 400, style: "normal" },
        { name: "Geist", data: geistMedium, weight: 500, style: "normal" },
      ],
    },
  );
}
