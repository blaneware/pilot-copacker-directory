import { readFile } from "node:fs/promises";

const FORMAT_IDS = new Set([
  "canned-beverages",
  "bottled-sauces",
  "dry-blends",
  "snacks-bars",
  "baked-goods",
  "gummies-supplements",
  "frozen",
]);
const MOQ_TIER_IDS = new Set(["under-1000", "1000-5000", "5000-10000", "pilot"]);
const CERT_IDS = new Set([
  "fda-registered",
  "sqf",
  "usda-organic",
  "kosher",
  "gluten-free",
  "non-gmo",
]);
const STATUS_IDS = new Set(["listed", "limited", "confirm"]);
const KINDS = new Set([
  "co-packer",
  "co-manufacturer",
  "food-innovation-center",
  "pilot-plant",
  "mobile-canner",
  "shared-production",
]);

const catalog = JSON.parse(await readFile("data/facilities.json", "utf8"));
const errors = [];
const slugs = new Set();

if (!catalog.updatedAt || !Array.isArray(catalog.facilities)) {
  errors.push("catalog must include updatedAt and facilities[]");
}

for (const facility of catalog.facilities ?? []) {
  const label = facility.slug || facility.name || "(unnamed)";
  if (!facility.slug || !/^[a-z0-9-]+$/.test(facility.slug)) errors.push(`${label}: invalid slug`);
  if (slugs.has(facility.slug)) errors.push(`${label}: duplicate slug`);
  slugs.add(facility.slug);
  if (!facility.name || !facility.city || !/^[A-Z]{2}$/.test(facility.state ?? "")) {
    errors.push(`${label}: name, city, and 2-letter state are required`);
  }
  if (!facility.website?.startsWith("https://")) errors.push(`${label}: website must be https`);
  if (!KINDS.has(facility.kind)) errors.push(`${label}: unknown kind`);
  if (!STATUS_IDS.has(facility.status)) errors.push(`${label}: unknown status`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(facility.lastVerified ?? "")) errors.push(`${label}: lastVerified must be YYYY-MM-DD`);
  if (!facility.summary || !facility.statusNote || !facility.moq?.notes || !facility.moq?.display) {
    errors.push(`${label}: summary, statusNote, and MOQ display/notes are required`);
  }
  if (!Array.isArray(facility.sources) || facility.sources.length === 0) {
    errors.push(`${label}: at least one source URL is required`);
  }
  for (const format of facility.formats ?? []) {
    if (!FORMAT_IDS.has(format)) errors.push(`${label}: unknown format ${format}`);
  }
  for (const tier of facility.moq?.tiers ?? []) {
    if (!MOQ_TIER_IDS.has(tier)) errors.push(`${label}: unknown MOQ tier ${tier}`);
  }
  for (const cert of facility.certifications ?? []) {
    if (!CERT_IDS.has(cert)) errors.push(`${label}: unknown certification ${cert}`);
  }
  if (facility.moq?.unitMinimum != null && typeof facility.moq.unitMinimum !== "number") {
    errors.push(`${label}: unitMinimum must be a number or null`);
  }
  if (facility.moq?.display === "Contact for MOQ" && facility.moq?.unitMinimum != null) {
    errors.push(`${label}: Contact for MOQ cannot also set a unit minimum`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`validate-data: ${catalog.facilities.length} facilities ok`);
