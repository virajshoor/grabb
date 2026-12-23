import type { MetadataRoute } from "next";
import { siteUrl } from "@/components/Seo";
import { listAllDevices } from "@/lib/catalog";
export const revalidate = 3600;
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/pricing",
    ...listAllDevices().map((d) => "/devices/" + d.slug),
  ].map((path) => ({ url: siteUrl + path }));
}
