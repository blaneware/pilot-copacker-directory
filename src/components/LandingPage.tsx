import Link from "next/link";
import { FacilityTable } from "@/components/FacilityTable";
import type { Facility } from "@/lib/types";

export function LandingPage({
  eyebrow,
  title,
  description,
  facilities,
  emptyMessage,
}: {
  eyebrow: string;
  title: string;
  description: string;
  facilities: Facility[];
  emptyMessage?: string;
}) {
  return (
    <>
      <section className="page-hero wrap">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lede">{description}</p>
      </section>
      <div className="wrap" style={{ paddingBottom: 48 }}>
        <FacilityTable
          facilities={facilities}
          emptyMessage={
            emptyMessage ??
            "No facilities in the current data file match this page. Open the full directory to search every listing."
          }
        />
        {facilities.length === 0 ? (
          <p className="fine">
            <Link href="/">Back to the directory</Link>
          </p>
        ) : null}
      </div>
    </>
  );
}
