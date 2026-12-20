export const FORMAT_IDS = [
  "canned-beverages",
  "bottled-sauces",
  "dry-blends",
  "snacks-bars",
  "baked-goods",
  "gummies-supplements",
  "frozen",
] as const;

export const MOQ_TIER_IDS = [
  "under-1000",
  "1000-5000",
  "5000-10000",
  "pilot",
] as const;

export const CERT_IDS = [
  "fda-registered",
  "sqf",
  "usda-organic",
  "kosher",
  "gluten-free",
  "non-gmo",
] as const;

export const REGION_IDS = ["northeast", "midwest", "south", "west"] as const;

export const STATUS_IDS = ["listed", "limited", "confirm"] as const;

export type FormatId = (typeof FORMAT_IDS)[number];
export type MoqTierId = (typeof MOQ_TIER_IDS)[number];
export type CertId = (typeof CERT_IDS)[number];
export type RegionId = (typeof REGION_IDS)[number];
export type StatusId = (typeof STATUS_IDS)[number];

export type FacilityKind =
  | "co-packer"
  | "co-manufacturer"
  | "food-innovation-center"
  | "pilot-plant"
  | "mobile-canner"
  | "shared-production";

export type Facility = {
  slug: string;
  name: string;
  kind: FacilityKind;
  city: string;
  state: string;
  address: string | null;
  website: string;
  phone: string | null;
  email: string | null;
  formats: FormatId[];
  formatNotes: string | null;
  moq: {
    display: string;
    unitMinimum: number | null;
    tiers: MoqTierId[];
    pilotRuns: boolean;
    notes: string;
  };
  certifications: CertId[];
  certificationNotes: string | null;
  status: StatusId;
  statusNote: string;
  lastVerified: string;
  summary: string;
  sources: string[];
  featured: boolean;
};

export type Catalog = {
  updatedAt: string;
  facilities: Facility[];
};

export type SiteConfig = {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  siteUrl: string;
  dataUpdated: string;
  shopify: {
    url: string;
    label: string;
    disclosure: string;
  };
};
