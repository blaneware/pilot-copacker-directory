import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/LandingPage";
import { facilitiesWithCert } from "@/lib/catalog";
import { CERT_LABELS } from "@/lib/labels";
import { CERT_IDS, type CertId } from "@/lib/types";
import { pageSocial } from "@/lib/social";

type Props = { params: Promise<{ cert: string }> };

export function generateStaticParams() {
  return CERT_IDS.map((cert) => ({ cert }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { cert } = await params;
  if (!CERT_IDS.includes(cert as CertId)) return { title: "Certification not found" };
  const label = CERT_LABELS[cert as CertId];
  const title = `${label} co-packers`;
  const description = `Directory facilities whose reviewed sources state ${label} for the plant or production.`;
  return {
    title,
    description,
    alternates: { canonical: `/certifications/${cert}` },
    ...pageSocial({ title, description, path: `/certifications/${cert}` }),
  };
}

export default async function CertificationPage({ params }: Props) {
  const { cert } = await params;
  if (!CERT_IDS.includes(cert as CertId)) notFound();
  const label = CERT_LABELS[cert as CertId];
  return (
    <LandingPage
      eyebrow="Certification"
      title={`${label} facilities`}
      description="Marked only from reviewed public sources. Certificates expire and scopes differ by product, so confirm the current document with the facility."
      facilities={facilitiesWithCert(cert)}
    />
  );
}
