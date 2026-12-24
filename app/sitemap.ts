import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { selectedProjects } from "@/data/portfolio";
import { notes } from "@/data/lab";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    { url: site.url + "/recruiter" },
    ...selectedProjects.map((p) => ({ url: site.url + "/projects/" + p.id })),
    ...notes.map((n) => ({ url: site.url + "/notes/" + n.slug })),
  ];
}
