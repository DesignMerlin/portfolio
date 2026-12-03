import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/** Everything is open to crawlers except the API and the doodle wall's admin page */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/wall-admin"] }, sitemap: `${siteUrl}/sitemap.xml` };
}
