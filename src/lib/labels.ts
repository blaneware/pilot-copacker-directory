import type { CertId, FacilityKind, FormatId, MoqTierId, RegionId, StatusId } from "./types";

export const FORMAT_LABELS: Record<FormatId, string> = {
  "canned-beverages": "Canned beverages",
  "bottled-sauces": "Bottled sauces & condiments",
  "dry-blends": "Dry blends & spices",
  "snacks-bars": "Snacks & bars",
  "baked-goods": "Baked goods",
  "gummies-supplements": "Gummies & supplements",
  frozen: "Frozen",
};

export const MOQ_LABELS: Record<MoqTierId, string> = {
  "under-1000": "Under 1,000 units",
  "1000-5000": "1,000–5,000",
  "5000-10000": "5,000–10,000",
  pilot: "Pilot runs available",
};

export const CERT_LABELS: Record<CertId, string> = {
  "fda-registered": "FDA registered",
  sqf: "SQF",
  "usda-organic": "USDA Organic",
  kosher: "Kosher",
  "gluten-free": "Gluten-free",
  "non-gmo": "Non-GMO",
};

export const REGION_LABELS: Record<RegionId, string> = {
  northeast: "Northeast",
  midwest: "Midwest",
  south: "South",
  west: "West",
};

export const STATUS_LABELS: Record<StatusId, string> = {
  listed: "Listed",
  limited: "Limited capacity",
  confirm: "Confirm before outreach",
};

export const KIND_LABELS: Record<FacilityKind, string> = {
  "co-packer": "Co-packer",
  "co-manufacturer": "Co-manufacturer",
  "food-innovation-center": "Food innovation center",
  "pilot-plant": "Pilot plant",
  "mobile-canner": "Mobile canner",
  "shared-production": "Shared production",
};

export const STATE_NAMES: Record<string, string> = {
  AL: "Alabama",
  AK: "Alaska",
  AZ: "Arizona",
  AR: "Arkansas",
  CA: "California",
  CO: "Colorado",
  CT: "Connecticut",
  DE: "Delaware",
  DC: "District of Columbia",
  FL: "Florida",
  GA: "Georgia",
  HI: "Hawaii",
  ID: "Idaho",
  IL: "Illinois",
  IN: "Indiana",
  IA: "Iowa",
  KS: "Kansas",
  KY: "Kentucky",
  LA: "Louisiana",
  ME: "Maine",
  MD: "Maryland",
  MA: "Massachusetts",
  MI: "Michigan",
  MN: "Minnesota",
  MS: "Mississippi",
  MO: "Missouri",
  MT: "Montana",
  NE: "Nebraska",
  NV: "Nevada",
  NH: "New Hampshire",
  NJ: "New Jersey",
  NM: "New Mexico",
  NY: "New York",
  NC: "North Carolina",
  ND: "North Dakota",
  OH: "Ohio",
  OK: "Oklahoma",
  OR: "Oregon",
  PA: "Pennsylvania",
  RI: "Rhode Island",
  SC: "South Carolina",
  SD: "South Dakota",
  TN: "Tennessee",
  TX: "Texas",
  UT: "Utah",
  VT: "Vermont",
  VA: "Virginia",
  WA: "Washington",
  WV: "West Virginia",
  WI: "Wisconsin",
  WY: "Wyoming",
};

export const STATE_REGIONS: Record<string, RegionId> = {
  CT: "northeast",
  ME: "northeast",
  MA: "northeast",
  NH: "northeast",
  RI: "northeast",
  VT: "northeast",
  NJ: "northeast",
  NY: "northeast",
  PA: "northeast",
  IL: "midwest",
  IN: "midwest",
  IA: "midwest",
  KS: "midwest",
  MI: "midwest",
  MN: "midwest",
  MO: "midwest",
  NE: "midwest",
  ND: "midwest",
  OH: "midwest",
  SD: "midwest",
  WI: "midwest",
  AL: "south",
  AR: "south",
  DE: "south",
  DC: "south",
  FL: "south",
  GA: "south",
  KY: "south",
  LA: "south",
  MD: "south",
  MS: "south",
  NC: "south",
  OK: "south",
  SC: "south",
  TN: "south",
  TX: "south",
  VA: "south",
  WV: "south",
  AK: "west",
  AZ: "west",
  CA: "west",
  CO: "west",
  HI: "west",
  ID: "west",
  MT: "west",
  NV: "west",
  NM: "west",
  OR: "west",
  UT: "west",
  WA: "west",
  WY: "west",
};

export function stateSlug(code: string): string {
  return (STATE_NAMES[code] ?? code).toLowerCase().replace(/\s+/g, "-");
}

export function stateFromSlug(slug: string): string | null {
  const match = Object.entries(STATE_NAMES).find(([, name]) => stateSlugFromName(name) === slug);
  return match?.[0] ?? null;
}

function stateSlugFromName(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "-");
}

export function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
