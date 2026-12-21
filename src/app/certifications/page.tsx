import type { Metadata } from "next";
import Link from "next/link";
import { facilitiesWithCert } from "@/lib/catalog";
import { CERT_LABELS } from "@/lib/labels";
import { CERT_IDS } from "@/lib/types";
import { pageSocial } from "@/lib/social";

export const metadata: Metadata = {
  title: "Co-packers by certification",
  description: "Browse directory listings by certifications stated in reviewed sources.",
  alternates: { canonical: "/certifications" },
  ...pageSocial({
    title: "Co-packers by certification",
    description: "Browse directory listings by certifications stated in reviewed sources.",
    path: "/certifications",
  }),
};

export default function CertificationsPage() {
  return (
    <>
      <section className="page-hero wrap">
        <p className="eyebrow">Certifications</p>
        <h1>Co-packers by certification</h1>
        <p className="lede">
          A certification is marked only when a reviewed source states it for the facility. Ask for the
          current certificate before a retailer pitch.
        </p>
      </section>
      <div className="wrap browse-grid">
        {CERT_IDS.map((cert) => (
          <Link key={cert} href={`/certifications/${cert}`}>
            {CERT_LABELS[cert]}
            <span>{facilitiesWithCert(cert).length} facilities</span>
          </Link>
        ))}
      </div>
    </>
  );
}
