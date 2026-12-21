import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/LandingPage";
import { facilitiesWithMoq } from "@/lib/catalog";
import { MOQ_LABELS } from "@/lib/labels";
import { MOQ_TIER_IDS, type MoqTierId } from "@/lib/types";
import { pageSocial } from "@/lib/social";

type Props = { params: Promise<{ tier: string }> };

export function generateStaticParams() {
  return MOQ_TIER_IDS.map((tier) => ({ tier }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tier } = await params;
  if (!MOQ_TIER_IDS.includes(tier as MoqTierId)) return { title: "MOQ tier not found" };
  const label = MOQ_LABELS[tier as MoqTierId];
  const title = `${label} co-packers`;
  const description = `US co-packers and pilot facilities matching ${label.toLowerCase()}, based on published figures only.`;
  return {
    title,
    description,
    alternates: { canonical: `/moq/${tier}` },
    ...pageSocial({ title, description, path: `/moq/${tier}` }),
  };
}

export default async function MoqPage({ params }: Props) {
  const { tier } = await params;
  if (!MOQ_TIER_IDS.includes(tier as MoqTierId)) notFound();
  const label = MOQ_LABELS[tier as MoqTierId];
  return (
    <LandingPage
      eyebrow="Minimum order"
      title={label}
      description="Published minimums only. A facility can appear in more than one tier when a trial and a production minimum differ. Confirm the current figure before you plan a run."
      facilities={facilitiesWithMoq(tier)}
      emptyMessage="No listing currently has a published unit minimum in this band. Facilities without a published unit minimum stay on the main directory as Contact for MOQ."
    />
  );
}
