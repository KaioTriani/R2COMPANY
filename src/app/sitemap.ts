import type { MetadataRoute } from "next";
import { SITE } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1 },
    { path: "/company", priority: 0.8 },
    { path: "/wedding", priority: 0.9 },
    { path: "/sports", priority: 0.9 },
    { path: "/creative", priority: 0.9 },
    { path: "/portfolio", priority: 0.8 },
    { path: "/eventos", priority: 0.7 },
    { path: "/contato", priority: 0.7 },
  ];
  return routes.map((r) => ({
    url: `${SITE.url}${r.path}`,
    lastModified: new Date("2026-12-10"),
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}
