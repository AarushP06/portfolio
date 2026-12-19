"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const NAV = [
  { id: "whoami", label: "/whoami" },
  { id: "cases", label: "/projects" },
  { id: "log", label: "/experience" },
  { id: "stack", label: "/stack" },
  { id: "contact", label: "/contact" },
];

function useClock(tz: string) {
  const [now, setNow] = useState<string>("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-CA", {
      timeZone: tz,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [tz]);
  return now;
}

export default function Sidebar() {
  const time = useClock(profile.timezone);
  const [active, setActive] = useState("whoami");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-line bg-bg/95 font-mono text-xs lg:flex">
      <a
        href={profile.resume}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-between bg-accent px-5 py-4 font-semibold uppercase tracking-widest text-[#04140a] transition hover:brightness-110"
      >
        resume.pdf <span aria-hidden>↗</span>
      </a>

      <div className="flex items-center gap-2 border-b border-line px-5 py-4 text-ink/80">
        <span className="pulse-dot h-2 w-2 rounded-full bg-accent" />
        {profile.status}
      </div>

      <nav className="flex flex-col gap-1 px-5 py-8">
        {NAV.map((n, i) => (
          <a
            key={n.id}
            href={`#${n.id}`}
            className={`group flex items-center justify-between py-1.5 text-sm transition ${
              active === n.id ? "text-accent" : "text-ink/70 hover:text-ink"
            }`}
          >
            <span>
              <span className="mr-2 text-muted">{active === n.id ? ">" : " "}</span>
              {n.label}
            </span>
            <span className="text-[10px] text-muted">0{i + 1}</span>
          </a>
        ))}
      </nav>

      <div className="mt-auto space-y-4 border-t border-line px-5 py-6 text-muted">
        <div>
          <div className="uppercase tracking-widest">local time</div>
          <div className="mt-1 text-base text-ink tabular-nums">{time || "--:--:--"}</div>
          <div>{profile.location} · EST</div>
        </div>
        <div className="space-y-1">
          <a className="block hover:text-accent" href={profile.github} target="_blank" rel="noreferrer">github ↗</a>
          <a className="block hover:text-accent" href={profile.linkedin} target="_blank" rel="noreferrer">linkedin ↗</a>
          <a className="block break-all hover:text-accent" href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
      </div>
    </aside>
  );
}
