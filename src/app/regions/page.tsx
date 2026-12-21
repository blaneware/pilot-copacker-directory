import type { Metadata } from "next";
import Link from "next/link";
import { facilitiesInRegion } from "@/lib/catalog";
import { REGION_LABELS } from "@/lib/labels";
import { REGION_IDS } from "@/lib/types";
import { pageSocial } from "@/lib/social";

export const metadata: Metadata = {
  title: "Co-packers by region",
  description: "Browse small-batch US co-packers by Northeast, Midwest, South, and West.",
  alternates: { canonical: "/regions" },
  ...pageSocial({
    title: "Co-packers by region",
    description: "Browse small-batch US co-packers by Northeast, Midwest, South, and West.",
    path: "/regions",
  }),
};

export default function RegionsPage() {
  return (
    <>
      <section className="page-hero wrap">
        <p className="eyebrow">Regions</p>
        <h1>Co-packers by region</h1>
        <p className="lede">Regions group the states that currently have a listing.</p>
      </section>
      <div className="wrap browse-grid">
        {REGION_IDS.map((region) => (
          <Link key={region} href={`/regions/${region}`}>
            {REGION_LABELS[region]}
            <span>{facilitiesInRegion(region).length} facilities</span>
          </Link>
        ))}
      </div>
    </>
  );
}
