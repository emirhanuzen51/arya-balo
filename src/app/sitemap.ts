import type { MetadataRoute } from "next";
import { halls, site } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const b = site.site;
  return [...["", "/iletisim", "/kvkk"].map((p) => ({ url: `${b}${p}` })), ...halls.map((h) => ({ url: `${b}/salonlar/${h.slug}` }))];
}
