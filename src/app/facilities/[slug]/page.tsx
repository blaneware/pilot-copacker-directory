import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShopifyModule } from "@/components/ShopifyModule";
import { getFacilities, getFacility } from "@/lib/catalog";
import { pageSocial } from "@/lib/social";
import {
  CERT_LABELS,
  FORMAT_LABELS,
  KIND_LABELS,
  STATE_NAMES,
  STATUS_LABELS,
  formatDate,
  stateSlug,
} from "@/lib/labels";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getFacilities().map((facility) => ({ slug: facility.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const facility = getFacility(slug);
  if (!facility) return { title: "Facility not found" };
  const title = `${facility.name} in ${facility.city}, ${facility.state}`;
  const description = `${facility.summary} MOQ: ${facility.moq.display}. Last verified ${facility.lastVerified}.`;
  return {
    title,
    description,
    alternates: { canonical: `/facilities/${facility.slug}` },
    ...pageSocial({
      title,
      description,
      path: `/facilities/${facility.slug}`,
    }),
  };
}

export default async function FacilityPage({ params }: Props) {
  const { slug } = await params;
  const facility = getFacility(slug);
  if (!facility) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: facility.name,
    url: facility.website,
    address: {
      "@type": "PostalAddress",
      streetAddress: facility.address ?? undefined,
      addressLocality: facility.city,
      addressRegion: facility.state,
      addressCountry: "US",
    },
  };

  return (
    <article className="detail wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="eyebrow">
        {KIND_LABELS[facility.kind]} ·{" "}
        <Link href={`/states/${stateSlug(facility.state)}`}>{STATE_NAMES[facility.state]}</Link>
      </p>
      <h1>{facility.name}</h1>
      <p className="lede">{facility.summary}</p>
      <div className="detail-grid">
        <div>
          <dl className="facts">
            <div>
              <dt>Location</dt>
              <dd>{facility.address ?? `${facility.city}, ${STATE_NAMES[facility.state]}`}</dd>
            </div>
            <div>
              <dt>Website</dt>
              <dd>
                <a href={facility.website} rel="noopener noreferrer" target="_blank">
                  {facility.website.replace(/^https:\/\//, "")}
                </a>
              </dd>
            </div>
            <div>
              <dt>Contact</dt>
              <dd>
                {[facility.phone, facility.email].filter(Boolean).join(" · ") || "Use the facility website"}
              </dd>
            </div>
            <div>
              <dt>Product formats</dt>
              <dd>
                {facility.formats.length ? (
                  <ul className="chips">
                    {facility.formats.map((format) => (
                      <li key={format}>
                        <Link href={`/formats/${format}`}>{FORMAT_LABELS[format]}</Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  "Confirm formats with the facility"
                )}
                {facility.formatNotes ? <p className="fine">{facility.formatNotes}</p> : null}
              </dd>
            </div>
            <div>
              <dt>Minimum order</dt>
              <dd>
                {facility.moq.display}
                <p className="fine">{facility.moq.notes}</p>
              </dd>
            </div>
            <div>
              <dt>Certifications</dt>
              <dd>
                {facility.certifications.length
                  ? facility.certifications.map((cert) => CERT_LABELS[cert]).join(", ")
                  : "None marked from the sources reviewed"}
                {facility.certificationNotes ? <p className="fine">{facility.certificationNotes}</p> : null}
              </dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>
                {STATUS_LABELS[facility.status]} · Last verified {formatDate(facility.lastVerified)}
                <p className="fine">{facility.statusNote}</p>
              </dd>
            </div>
          </dl>
          <h2>Sources</h2>
          <ul className="sources">
            {facility.sources.map((source) => (
              <li key={source}>
                <a href={source} rel="noopener noreferrer" target="_blank">
                  {source}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="panel">
            <h2>Request a pilot-run intro</h2>
            <p className="fine">
              Send the directory a note about this facility. This does not email the co-packer for you.
            </p>
            <Link className="button" href={`/request-intro?facility=${facility.slug}`}>
              Request an intro
            </Link>
          </div>
          <div style={{ height: 16 }} />
          <ShopifyModule variant="facility" />
        </div>
      </div>
    </article>
  );
}
