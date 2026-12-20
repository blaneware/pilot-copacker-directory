"use client";

import { useMemo, useState } from "react";
import { FacilityTable } from "@/components/FacilityTable";
import { filterFacilities } from "@/lib/catalog";
import {
  CERT_LABELS,
  FORMAT_LABELS,
  MOQ_LABELS,
  REGION_LABELS,
  STATE_NAMES,
  STATUS_LABELS,
} from "@/lib/labels";
import type { CertId, Facility, FormatId, MoqTierId, RegionId, StatusId } from "@/lib/types";
import { CERT_IDS, FORMAT_IDS, MOQ_TIER_IDS, REGION_IDS, STATUS_IDS } from "@/lib/types";

type Props = {
  facilities: Facility[];
  initial?: {
    q?: string;
    state?: string;
    region?: string;
    format?: string;
    moq?: string;
    cert?: string;
    status?: string;
  };
};

export function DirectoryExplorer({ facilities, initial }: Props) {
  const [q, setQ] = useState(initial?.q ?? "");
  const [state, setState] = useState(initial?.state ?? "");
  const [region, setRegion] = useState(initial?.region ?? "");
  const [format, setFormat] = useState(initial?.format ?? "");
  const [moq, setMoq] = useState(initial?.moq ?? "");
  const [cert, setCert] = useState(initial?.cert ?? "");
  const [status, setStatus] = useState(initial?.status ?? "");

  const states = useMemo(
    () => [...new Set(facilities.map((facility) => facility.state))].sort(),
    [facilities],
  );

  const results = useMemo(
    () => filterFacilities(facilities, { q, state, region, format, moq, cert, status }),
    [facilities, q, state, region, format, moq, cert, status],
  );

  function reset() {
    setQ("");
    setState("");
    setRegion("");
    setFormat("");
    setMoq("");
    setCert("");
    setStatus("");
  }

  return (
    <section className="explorer" aria-label="Search and filter facilities">
      <div className="search-row">
        <label className="search-label">
          <span>Search</span>
          <input
            type="search"
            value={q}
            onChange={(event) => setQ(event.target.value)}
            placeholder="Name, city, sauce, pilot, SQF…"
            autoComplete="off"
          />
        </label>
        <p className="result-count" aria-live="polite">
          {results.length} {results.length === 1 ? "facility" : "facilities"}
        </p>
      </div>
      <div className="filters">
        <label>
          State
          <select value={state} onChange={(event) => setState(event.target.value)}>
            <option value="">All states</option>
            {states.map((code) => (
              <option key={code} value={code}>
                {STATE_NAMES[code]}
              </option>
            ))}
          </select>
        </label>
        <label>
          Region
          <select value={region} onChange={(event) => setRegion(event.target.value)}>
            <option value="">All regions</option>
            {REGION_IDS.map((id) => (
              <option key={id} value={id}>
                {REGION_LABELS[id as RegionId]}
              </option>
            ))}
          </select>
        </label>
        <label>
          Format
          <select value={format} onChange={(event) => setFormat(event.target.value)}>
            <option value="">All formats</option>
            {FORMAT_IDS.map((id) => (
              <option key={id} value={id}>
                {FORMAT_LABELS[id as FormatId]}
              </option>
            ))}
          </select>
        </label>
        <label>
          MOQ
          <select value={moq} onChange={(event) => setMoq(event.target.value)}>
            <option value="">Any published MOQ</option>
            {MOQ_TIER_IDS.map((id) => (
              <option key={id} value={id}>
                {MOQ_LABELS[id as MoqTierId]}
              </option>
            ))}
          </select>
        </label>
        <label>
          Certification
          <select value={cert} onChange={(event) => setCert(event.target.value)}>
            <option value="">Any certification</option>
            {CERT_IDS.map((id) => (
              <option key={id} value={id}>
                {CERT_LABELS[id as CertId]}
              </option>
            ))}
          </select>
        </label>
        <label>
          Status
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="">Any status</option>
            {STATUS_IDS.map((id) => (
              <option key={id} value={id}>
                {STATUS_LABELS[id as StatusId]}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="text-button" onClick={reset}>
          Clear filters
        </button>
      </div>
      <p className="fine filter-note">
        MOQ filters only include facilities with a published unit minimum, a stated no-minimum policy,
        or an explicit pilot program. Everyone else stays visible until you choose an MOQ filter, and
        those listings say Contact for MOQ.
      </p>
      <FacilityTable facilities={results} />
    </section>
  );
}
