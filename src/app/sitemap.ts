import type { MetadataRoute } from "next";
import { PROCEDURES } from "@/data/procedures";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://designplasticsurgery.com";

  const staticRoutes = [
    "",
    "/about",
    "/doctor",
    "/procedures",
    "/before-and-after",
    "/gallery",
    "/patient-journey",
    "/faqs",
    "/contact",
    "/consultation",
    "/privacy-policy",
    "/terms-of-use",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...PROCEDURES.map((proc) => ({
      url: `${baseUrl}/procedures/${proc.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];
}
