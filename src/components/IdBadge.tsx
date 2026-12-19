"use client";

import { useState } from "react";
import { profile } from "@/data/profile";

const initials = profile.name
  .split(" ")
  .map((p) => p[0])
  .join("");

/** Photo styled as a security access badge. Falls back to initials if the photo is missing. */
export default function IdBadge() {
  const [failed, setFailed] = useState(!profile.photo);

  return (
    <figure className="badge group relative mx-auto w-full max-w-[340px] border border-line bg-panel/90 font-mono text-[11px] shadow-[0_30px_80px_-30px_rgba(74,222,128,0.25)]">
      {/* lanyard slot */}
      <div className="absolute -top-3 left-1/2 h-3 w-16 -translate-x-1/2 border border-b-0 border-line bg-bg" />

      <div className="flex items-center justify-between border-b border-line px-4 py-2.5 uppercase tracking-widest text-muted">
        <span>access badge</span>
        <span className="flex items-center gap-1.5 text-accent">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" /> verified
        </span>
      </div>

      <div className="p-4">
        <div className="relative aspect-[4/5] overflow-hidden border border-line bg-bg">
          {!failed ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profile.photo}
              alt={`Photo of ${profile.name}`}
              onError={() => setFailed(true)}
              className="badge-photo h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-muted">
              <span className="font-sans text-7xl font-bold text-ink/80">{initials}</span>
              <span className="uppercase tracking-widest">photo pending</span>
            </div>
          )}
          <div className="badge-tint pointer-events-none absolute inset-0" />
          <div className="scan-line pointer-events-none absolute left-0 right-0 h-10 bg-gradient-to-b from-transparent via-accent/25 to-transparent" />

          {/* corner brackets */}
          {[
            "left-2 top-2 border-l border-t",
            "right-2 top-2 border-r border-t",
            "left-2 bottom-2 border-l border-b",
            "right-2 bottom-2 border-r border-b",
          ].map((c) => (
            <span key={c} className={`absolute h-4 w-4 border-accent ${c}`} />
          ))}
          <span className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-bg/80 px-2 py-0.5 uppercase tracking-widest text-accent">
            face match ✓
          </span>
        </div>

        <dl className="mt-4 grid grid-cols-[5.5rem_1fr] gap-y-1.5">
          <dt className="uppercase tracking-widest text-muted">name</dt>
          <dd className="text-ink">{profile.name}</dd>
          <dt className="uppercase tracking-widest text-muted">role</dt>
          <dd className="text-ink/80">{profile.role}</dd>
          <dt className="uppercase tracking-widest text-muted">base</dt>
          <dd className="text-ink/80">{profile.location}</dd>
          <dt className="uppercase tracking-widest text-muted">status</dt>
          <dd className="text-accent">open to internships</dd>
        </dl>

        {/* decorative barcode */}
        <div
          aria-hidden
          className="mt-4 h-8 opacity-60"
          style={{
            background:
              "repeating-linear-gradient(90deg, #d7dee4 0 2px, transparent 2px 4px, #d7dee4 4px 5px, transparent 5px 9px, #d7dee4 9px 12px, transparent 12px 14px)",
          }}
        />
      </div>
    </figure>
  );
}
