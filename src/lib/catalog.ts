import catalogJson from "../../data/facilities.json";
import siteJson from "../../data/site.json";
import { STATE_REGIONS, stateFromSlug, stateSlug } from "./labels";
import type {
  Catalog,
  CertId,
  Facility,
  FormatId,
  MoqTierId,
  RegionId,
  SiteConfig,
  StatusId,
} from "./types";

const catalog = catalogJson as Catalog;
const site = siteJson as SiteConfig;

export function getSite(): SiteConfig {
  return site;
}

export function getCatalog(): Catalog {
  return catalog;
}

export function getFacilities(): Facility[] {
  return [...catalog.facilities].sort((a, b) => a.name.localeCompare(b.name));
}

export function getFacility(slug: string): Facility | undefined {
  return catalog.facilities.find((facility) => facility.slug === slug);
}

export function regionFor(facility: Facility): RegionId {
  return STATE_REGIONS[facility.state];
}

export type DirectoryFilters = {
  q?: string;
  state?: string;
  region?: string;
  format?: string;
  moq?: string;
  cert?: string;
  status?: string;
};

export function filterFacilities(facilities: Facility[], filters: DirectoryFilters): Facility[] {
  const query = filters.q?.trim().toLowerCase() ?? "";
  return facilities.filter((facility) => {
    if (filters.state && facility.state !== filters.state) return false;
    if (filters.region && regionFor(facility) !== filters.region) return false;
    if (filters.format && !facility.formats.includes(filters.format as FormatId)) return false;
    if (filters.moq === "pilot") {
      if (!facility.moq.pilotRuns && !facility.moq.tiers.includes("pilot")) return false;
    } else if (filters.moq && !facility.moq.tiers.includes(filters.moq as MoqTierId)) {
      return false;
    }
    if (filters.cert && !facility.certifications.includes(filters.cert as CertId)) return false;
    if (filters.status && facility.status !== (filters.status as StatusId)) return false;
    if (!query) return true;
    const haystack = [
      facility.name,
      facility.city,
      facility.state,
      facility.summary,
      facility.moq.display,
      facility.moq.notes,
      facility.formatNotes ?? "",
      ...facility.formats,
      ...facility.certifications,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });
}

export function facilitiesInState(slug: string): Facility[] {
  const code = stateFromSlug(slug);
  if (!code) return [];
  return getFacilities().filter((facility) => facility.state === code);
}

export function facilitiesInRegion(region: string): Facility[] {
  return getFacilities().filter((facility) => regionFor(facility) === region);
}

export function facilitiesWithFormat(format: string): Facility[] {
  return getFacilities().filter((facility) => facility.formats.includes(format as FormatId));
}

export function facilitiesWithMoq(tier: string): Facility[] {
  return filterFacilities(getFacilities(), { moq: tier });
}

export function facilitiesWithCert(cert: string): Facility[] {
  return getFacilities().filter((facility) => facility.certifications.includes(cert as CertId));
}

export function listedStates(): { code: string; slug: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const facility of catalog.facilities) {
    counts.set(facility.state, (counts.get(facility.state) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([code, count]) => ({
      code,
      slug: stateSlug(code),
      count,
    }))
    .sort((a, b) => a.code.localeCompare(b.code));
}

export function siteUrl(): string {
  const configured = site.siteUrl.trim() || process.env.SITE_URL?.trim() || "";
  if (configured) return configured.replace(/\/$/, "");
  return "https://pilot-run.apps.grok.bot";
}
