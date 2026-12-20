import Link from "next/link";
import { CERT_LABELS, FORMAT_LABELS, KIND_LABELS, STATE_NAMES, STATUS_LABELS, formatDate } from "@/lib/labels";
import type { Facility } from "@/lib/types";

export function FacilityTable({
  facilities,
  emptyMessage = "No facilities match these filters. Clear a filter or try a broader search.",
}: {
  facilities: Facility[];
  emptyMessage?: string;
}) {
  if (facilities.length === 0) {
    return <p className="empty">{emptyMessage}</p>;
  }

  return (
    <>
      <div className="table-wrap">
        <table className="facility-table">
          <thead>
            <tr>
              <th>Facility</th>
              <th>Location</th>
              <th>Formats</th>
              <th>MOQ</th>
              <th>Certifications</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {facilities.map((facility) => (
              <tr key={facility.slug}>
                <td>
                  <Link href={`/facilities/${facility.slug}`}>{facility.name}</Link>
                  <span className="muted">{KIND_LABELS[facility.kind]}</span>
                </td>
                <td>
                  {facility.city}, {facility.state}
                </td>
                <td>{facility.formats.map((format) => FORMAT_LABELS[format]).join(", ") || "Confirm formats"}</td>
                <td>{facility.moq.display}</td>
                <td>
                  {facility.certifications.map((cert) => CERT_LABELS[cert]).join(", ") || "None published"}
                </td>
                <td>
                  {STATUS_LABELS[facility.status]}
                  <span className="muted">Verified {formatDate(facility.lastVerified)}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="card-list">
        {facilities.map((facility) => (
          <article className="facility-card" key={facility.slug}>
            <p className="eyebrow">
              {KIND_LABELS[facility.kind]} · {facility.city}, {STATE_NAMES[facility.state]}
            </p>
            <h2>
              <Link href={`/facilities/${facility.slug}`}>{facility.name}</Link>
            </h2>
            <p>{facility.summary}</p>
            <dl>
              <div>
                <dt>MOQ</dt>
                <dd>{facility.moq.display}</dd>
              </div>
              <div>
                <dt>Verified</dt>
                <dd>{formatDate(facility.lastVerified)}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </>
  );
}
