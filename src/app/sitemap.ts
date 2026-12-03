import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";

// Generated at build time, so lastModified is the date of the last deploy.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${profile.siteUrl}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
  ];
}
