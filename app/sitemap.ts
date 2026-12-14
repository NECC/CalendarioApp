import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://calendario.necc.pt",
      lastModified: new Date(),
    },
  ];
}