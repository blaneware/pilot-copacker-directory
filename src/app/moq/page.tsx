import type { Metadata } from "next";
import Link from "next/link";
import { facilitiesWithMoq } from "@/lib/catalog";
import { MOQ_LABELS } from "@/lib/labels";
import { MOQ_TIER_IDS } from "@/lib/types";
import { pageSocial } from "@/lib/social";

export const metadata: Metadata = {
  title: "Co-packers by minimum order",
  description: "Browse co-packers by published minimum order tier, including pilot runs.",
  alternates: { canonical: "/moq" },
  ...pageSocial({
    title: "Co-packers by minimum order",
    description: "Browse co-packers by published minimum order tier, including pilot runs.",
    path: "/moq",
  }),
};

export default function MoqIndexPage() {
  return (
    <>
      <section className="page-hero wrap">
        <p className="eyebrow">Minimums</p>
        <h1>Co-packers by MOQ tier</h1>
        <p className="lede">
          These pages only include facilities with a published unit figure, a stated no-minimum policy,
          or an explicit pilot program. Unpublished minimums stay on the main directory as Contact for
          MOQ.
        </p>
      </section>
      <div className="wrap browse-grid">
        {MOQ_TIER_IDS.map((tier) => (
          <Link key={tier} href={`/moq/${tier}`}>
            {MOQ_LABELS[tier]}
            <span>{facilitiesWithMoq(tier).length} facilities</span>
          </Link>
        ))}
      </div>
    </>
  );
}
