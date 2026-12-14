// robots.txt: os motores de pesquisa podem ver a página de entrada.
// A API e os calendários (o da app no browser volta para "/") não interessam aos resultados.
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/calendario", "/computador"],
    },
    sitemap: "https://calendario.necc.pt/sitemap.xml",
  };
}
