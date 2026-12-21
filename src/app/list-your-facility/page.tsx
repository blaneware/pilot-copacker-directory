import type { Metadata } from "next";
import { InquiryForm } from "@/components/InquiryForm";
import { pageSocial } from "@/lib/social";

export const metadata: Metadata = {
  title: "List your facility",
  description: "Ask to add a US co-packer or food innovation center, or request featured placement.",
  alternates: { canonical: "/list-your-facility" },
  ...pageSocial({
    title: "List your facility",
    description: "Ask to add a US co-packer or food innovation center, or request featured placement.",
    path: "/list-your-facility",
  }),
};

export default function ListFacilityPage() {
  return (
    <section className="page-hero wrap" style={{ paddingBottom: 48 }}>
      <p className="eyebrow">For facilities</p>
      <h1>List your facility</h1>
      <p className="lede">
        Tell us about a US co-packer, co-manufacturer, or food innovation center that takes small or
        pilot runs. Featured placement is a request, not an automatic listing. Published minimums are
        added only when a public source supports them.
      </p>
      <InquiryForm kind="list-facility" />
    </section>
  );
}
