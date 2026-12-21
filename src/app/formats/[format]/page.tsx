import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/LandingPage";
import { facilitiesWithFormat } from "@/lib/catalog";
import { FORMAT_LABELS } from "@/lib/labels";
import { FORMAT_IDS, type FormatId } from "@/lib/types";
import { pageSocial } from "@/lib/social";

type Props = { params: Promise<{ format: string }> };

export function generateStaticParams() {
  return FORMAT_IDS.map((format) => ({ format }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { format } = await params;
  if (!FORMAT_IDS.includes(format as FormatId)) return { title: "Format not found" };
  const label = FORMAT_LABELS[format as FormatId];
  const title = `${label} co-packers`;
  const description = `Small-batch and pilot-run US co-packers and food innovation centers for ${label.toLowerCase()}.`;
  return {
    title,
    description,
    alternates: { canonical: `/formats/${format}` },
    ...pageSocial({ title, description, path: `/formats/${format}` }),
  };
}

export default async function FormatPage({ params }: Props) {
  const { format } = await params;
  if (!FORMAT_IDS.includes(format as FormatId)) notFound();
  const label = FORMAT_LABELS[format as FormatId];
  return (
    <LandingPage
      eyebrow="Product format"
      title={`${label} co-packers`}
      description={`Facilities whose reviewed sources support ${label.toLowerCase()}. Package type and process still need to be confirmed with the plant.`}
      facilities={facilitiesWithFormat(format)}
    />
  );
}
