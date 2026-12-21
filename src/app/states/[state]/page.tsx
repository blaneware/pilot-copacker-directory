import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/LandingPage";
import { facilitiesInState, listedStates } from "@/lib/catalog";
import { STATE_NAMES, stateFromSlug } from "@/lib/labels";
import { pageSocial } from "@/lib/social";

type Props = { params: Promise<{ state: string }> };

export function generateStaticParams() {
  return listedStates().map((state) => ({ state: state.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state } = await params;
  const code = stateFromSlug(state);
  if (!code) return { title: "State not found" };
  const title = `Small-batch co-packers in ${STATE_NAMES[code]}`;
  const description = `US co-packers and food innovation centers in ${STATE_NAMES[code]} that publish small-batch, pilot-run, or startup production details.`;
  return {
    title,
    description,
    alternates: { canonical: `/states/${state}` },
    ...pageSocial({ title, description, path: `/states/${state}` }),
  };
}

export default async function StatePage({ params }: Props) {
  const { state } = await params;
  const code = stateFromSlug(state);
  if (!code) notFound();
  const facilities = facilitiesInState(state);
  return (
    <LandingPage
      eyebrow="State"
      title={`Small-batch co-packers in ${STATE_NAMES[code]}`}
      description={`Facilities in ${STATE_NAMES[code]} with public pages reviewed for this directory. Confirm minimums and capacity directly.`}
      facilities={facilities}
    />
  );
}
