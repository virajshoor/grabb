import type { MetadataRoute } from "next";
import { siteUrl } from "@/components/Seo";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/devices/", "/pricing"],
      disallow: ["/dashboard", "/v1/", "/api/", "/sign-in", "/sign-up"],
    },
    sitemap: siteUrl + "/sitemap.xml",
  };
}
