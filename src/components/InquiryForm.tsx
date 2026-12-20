"use client";

import { FormEvent, useState } from "react";

type Props = {
  kind: "list-facility" | "pilot-intro";
  facilitySlug?: string;
  facilityName?: string;
};

export function InquiryForm({ kind, facilitySlug, facilityName }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError("");
    const response = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        kind,
        name: data.get("name"),
        email: data.get("email"),
        company: data.get("company"),
        phone: data.get("phone"),
        facilitySlug: data.get("facilitySlug") || facilitySlug || "",
        facilityName: data.get("facilityName"),
        state: data.get("state"),
        website: data.get("website"),
        productFormat: data.get("productFormat"),
        targetQuantity: data.get("targetQuantity"),
        message: data.get("message"),
        featuredInterest: data.get("featuredInterest") === "on",
        websiteConfirm: data.get("websiteConfirm"),
      }),
    });
    const payload = (await response.json().catch(() => ({}))) as { error?: string };
    if (!response.ok) {
      setStatus("error");
      setError(payload.error || "The request could not be saved.");
      return;
    }
    setStatus("sent");
    form.reset();
  }

  if (status === "sent") {
    return (
      <p className="success" role="status">
        Request saved. The directory operator can follow up from the stored submission. This form does
        not contact the co-packer automatically.
      </p>
    );
  }

  return (
    <form className="inquiry-form" onSubmit={onSubmit}>
      <label className="honeypot">
        Leave blank
        <input name="websiteConfirm" tabIndex={-1} autoComplete="off" />
      </label>
      <label>
        Your name
        <input name="name" required maxLength={120} autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required maxLength={160} autoComplete="email" />
      </label>
      <label>
        Company or brand
        <input name="company" maxLength={160} autoComplete="organization" />
      </label>
      <label>
        Phone
        <input name="phone" maxLength={40} autoComplete="tel" />
      </label>
      {kind === "list-facility" ? (
        <>
          <label>
            Facility name
            <input name="facilityName" required maxLength={160} defaultValue={facilityName} />
          </label>
          <label>
            Facility website
            <input name="website" type="url" maxLength={300} placeholder="https://" />
          </label>
          <label>
            State
            <input name="state" maxLength={40} />
          </label>
          <label className="check">
            <input name="featuredInterest" type="checkbox" />
            I am interested in featured placement
          </label>
        </>
      ) : (
        <>
          <label>
            Facility
            <input
              name="facilityName"
              maxLength={160}
              defaultValue={facilityName}
              placeholder="Optional, if you already have one in mind"
            />
          </label>
          <input type="hidden" name="facilitySlug" value={facilitySlug ?? ""} />
          <label>
            Product format
            <input name="productFormat" maxLength={80} placeholder="Hot sauce, canned tea, granola…" />
          </label>
          <label>
            Target first-run quantity
            <input name="targetQuantity" maxLength={80} placeholder="For example, 500 units" />
          </label>
          <label>
            Preferred state
            <input name="state" maxLength={40} />
          </label>
        </>
      )}
      <label>
        {kind === "list-facility" ? "What should the listing say?" : "What are you trying to make?"}
        <textarea name="message" required minLength={12} maxLength={4000} rows={6} />
      </label>
      {error ? (
        <p className="error" role="alert">
          {error}
        </p>
      ) : null}
      <button className="button" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Saving…" : kind === "list-facility" ? "Submit listing request" : "Request pilot-run intro"}
      </button>
      <p className="fine">
        Submissions are stored so the directory operator can review them. Do not include recipe secrets
        or payment details.
      </p>
    </form>
  );
}
