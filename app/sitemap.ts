import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

const staticRoutes = [
  { path: "", priority: 1, frequency: "weekly" as const },
  { path: "/about", priority: 0.8, frequency: "monthly" as const },
  { path: "/features", priority: 0.9, frequency: "monthly" as const },
  { path: "/download", priority: 0.9, frequency: "monthly" as const },
  { path: "/contact", priority: 0.7, frequency: "monthly" as const },
  { path: "/support", priority: 0.6, frequency: "monthly" as const },
  { path: "/faq", priority: 0.6, frequency: "monthly" as const },
  { path: "/careers", priority: 0.5, frequency: "weekly" as const },
  { path: "/privacy-policy", priority: 0.3, frequency: "yearly" as const },
  { path: "/terms", priority: 0.3, frequency: "yearly" as const },
  { path: "/refund-policy", priority: 0.3, frequency: "yearly" as const },
  { path: "/shipping-policy", priority: 0.3, frequency: "yearly" as const },
  { path: "/cookies-policy", priority: 0.3, frequency: "yearly" as const },
  { path: "/data-deletion", priority: 0.3, frequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route.path}`,
    changeFrequency: route.frequency,
    priority: route.priority,
  }));
}
