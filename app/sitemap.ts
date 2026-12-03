import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

/** Every page a visitor can reach, and every live project (the same list the site shows) */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  return [
    { url: siteUrl, priority: 1 },
    { url: `${siteUrl}/about` },
    { url: `${siteUrl}/projects` },
    { url: `${siteUrl}/playground` },
    ...projects.map((p) => ({ url: `${siteUrl}/work/${p.slug}`, priority: 0.8 })),
  ];
}
