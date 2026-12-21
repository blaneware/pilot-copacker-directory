import type { Metadata } from "next";
import Link from "next/link";
import { facilitiesWithFormat } from "@/lib/catalog";
import { FORMAT_LABELS } from "@/lib/labels";
import { FORMAT_IDS } from "@/lib/types";
import { pageSocial } from "@/lib/social";

export const metadata: Metadata = {
  title: "Co-packers by product format",
  description: "Find small-batch co-packers for canned beverages, sauces, dry blends, snacks, baked goods, gummies, and frozen products.",
  alternates: { canonical: "/formats" },
  ...pageSocial({
    title: "Co-packers by product format",
    description: "Find small-batch co-packers for canned beverages, sauces, dry blends, snacks, baked goods, gummies, and frozen products.",
    path: "/formats",
  }),
};

export default function FormatsPage() {
  return (
    <>
      <section className="page-hero wrap">
        <p className="eyebrow">Formats</p>
        <h1>Co-packers by product format</h1>
        <p className="lede">A facility appears here only when a reviewed source supports that format.</p>
      </section>
      <div className="wrap browse-grid">
        {FORMAT_IDS.map((format) => (
          <Link key={format} href={`/formats/${format}`}>
            {FORMAT_LABELS[format]}
            <span>{facilitiesWithFormat(format).length} facilities</span>
          </Link>
        ))}
      </div>
    </>
  );
}
