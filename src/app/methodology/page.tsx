import type { Metadata } from "next";
import { getCatalog } from "@/lib/catalog";
import { pageSocial } from "@/lib/social";

export const metadata: Metadata = {
  title: "How listings are verified",
  description: "How this directory records co-packers, minimums, certifications, and last-verified dates.",
  alternates: { canonical: "/methodology" },
  ...pageSocial({
    title: "How listings are verified",
    description: "How this directory records co-packers, minimums, certifications, and last-verified dates.",
    path: "/methodology",
  }),
};

export default function MethodologyPage() {
  const catalog = getCatalog();
  return (
    <section className="page-hero wrap" style={{ paddingBottom: 56 }}>
      <p className="eyebrow">Methodology</p>
      <h1>How listings are verified</h1>
      <p className="lede">
        The directory is a curated JSON file, currently dated {catalog.updatedAt}, with{" "}
        {catalog.facilities.length} facilities. A nightly update can replace that file after the same
        checks.
      </p>
      <div className="panel">
        <h2>What gets listed</h2>
        <p>
          A facility is included when a public page shows that it co-packs, co-manufactures, or runs
          pilot production for food, beverage, or CPG brands in the United States, and that small,
          trial, or startup work is part of the offer.
        </p>
        <h2>Minimums</h2>
        <p>
          A unit minimum is shown only when a reviewed source publishes one. Gallon, pound, case, and
          dollar figures stay in the notes and are not converted into units. If no unit minimum is
          published, the listing says Contact for MOQ.
        </p>
        <h2>Certifications</h2>
        <p>
          FDA registered, SQF, USDA Organic, Kosher, Gluten-free, and Non-GMO are marked only when a
          reviewed source states that certification for the facility. Inspection, training, or a
          product claim is explained in the notes and is not treated as the certification.
        </p>
        <h2>Status and dates</h2>
        <p>
          Last verified is the date the cited pages were reviewed. Limited means the facility itself
          describes co-packing as occasional or constrained. Confirm before outreach means the current
          public page does not clearly offer staffed co-packing.
        </p>
        <h2>Updating the file</h2>
        <p>
          Edit <code>data/facilities.json</code>, keep a source URL for every listing, then run{" "}
          <code>npm run validate:data</code>. Do not add a company, minimum, or certification that you
          have not checked.
        </p>
      </div>
    </section>
  );
}
