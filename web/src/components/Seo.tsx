import type { Metadata } from "next";
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://grabb.up.railway.app",
).origin;
export function meta(
  title: string,
  description: string,
  path: string,
): Metadata {
  const images = [siteUrl + "/og-default.svg"];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "grabb",
      type: "website",
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
export function Schema({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...data,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
export function Breadcrumbs({ items }: { items: string[][] }) {
  return (
    <Schema
      data={{
        "@type": "BreadcrumbList",
        itemListElement: [["Home", "/"], ...items].map(([name, path], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item: siteUrl + path,
        })),
      }}
    />
  );
}
