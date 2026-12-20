import type { MetadataRoute } from "next";
import { getFacilities, listedStates, siteUrl } from "@/lib/catalog";
import { CERT_IDS, FORMAT_IDS, MOQ_TIER_IDS, REGION_IDS } from "@/lib/types";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const staticPaths = [
    "",
    "/formats",
    "/states",
    "/regions",
    "/moq",
    "/certifications",
    "/methodology",
    "/list-your-facility",
    "/request-intro",
  ];
  return [
    ...staticPaths.map((path) => ({ url: `${base}${path || "/"}` })),
    ...getFacilities().map((facility) => ({ url: `${base}/facilities/${facility.slug}` })),
    ...listedStates().map((state) => ({ url: `${base}/states/${state.slug}` })),
    ...FORMAT_IDS.map((format) => ({ url: `${base}/formats/${format}` })),
    ...MOQ_TIER_IDS.map((tier) => ({ url: `${base}/moq/${tier}` })),
    ...CERT_IDS.map((cert) => ({ url: `${base}/certifications/${cert}` })),
    ...REGION_IDS.map((region) => ({ url: `${base}/regions/${region}` })),
  ];
}
