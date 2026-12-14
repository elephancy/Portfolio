import type { MetadataRoute } from "next";

import { projects } from "../data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://elfeel.me",
      changeFrequency: "weekly",
      priority: 1,
    },
    ...projects.filter((project) => project.projectPage && project.liveUrl).map((project) => ({
      url: project.liveUrl!,
      priority: 0.8,
    })),
  ];
}
