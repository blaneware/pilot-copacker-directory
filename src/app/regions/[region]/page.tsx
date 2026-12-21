import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/LandingPage";
import { facilitiesInRegion } from "@/lib/catalog";
import { REGION_LABELS } from "@/lib/labels";
import { REGION_IDS, type RegionId } from "@/lib/types";
import { pageSocial } from "@/lib/social";

type Props = { params: Promise<{ region: string }> };

export function generateStaticParams() {
  return REGION_IDS.map((region) => ({ region }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region } = await params;
  if (!REGION_IDS.includes(region as RegionId)) return { title: "Region not found" };
  const title = `${REGION_LABELS[region as RegionId]} co-packers`;
  const description = `Small-batch and pilot-run co-packers and food innovation centers in the ${REGION_LABELS[region as RegionId]}.`;
  return {
    title,
    description,
    alternates: { canonical: `/regions/${region}` },
    ...pageSocial({ title, description, path: `/regions/${region}` }),
  };
}

export default async function RegionPage({ params }: Props) {
  const { region } = await params;
  if (!REGION_IDS.includes(region as RegionId)) notFound();
  return (
    <LandingPage
      eyebrow="Region"
      title={`${REGION_LABELS[region as RegionId]} co-packers`}
      description="Facilities in this region with a reviewed public listing. Confirm travel, freight, and current capacity with the plant."
      facilities={facilitiesInRegion(region)}
    />
  );
}
