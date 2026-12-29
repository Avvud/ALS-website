import type { MetadataRoute } from "next";
import { services } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...services.map((s) => s.slug)].map((p) => ({ url: `https://www.alsengineering.com.sg/${p}` }));
}
