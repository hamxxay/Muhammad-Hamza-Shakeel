import type { MetadataRoute } from "next";
import { projects } from "@/data/profile";
import { absolute } from "@/lib/site";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absolute("/"), priority: 1 },
    ...projects.map(({ slug }) => ({
      url: absolute("/projects/" + slug),
      priority: 0.8,
    })),
  ];
}
