import Sidebar from "@/components/Sidebar";
import Shell from "@/components/Shell";
import IdBadge from "@/components/IdBadge";
import InteractiveGrid from "@/components/InteractiveGrid";
import DecryptedText from "@/components/DecryptedText";
import ConsoleEgg from "@/components/ConsoleEgg";
import {
  profile,
  focus,
  projects,
  experience,
  education,
  certs,
  skills,
  type Project,
} from "@/data/profile";

const hex = (n: number) => `0x${(n + 1).toString(16).padStart(2, "0").toUpperCase()}`;

function SectionLabel({ index, name }: { index: number; name: string }) {
  return (
    <div className="mb-10 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.25em] text-muted">
      <span className="text-accent">[{hex(index)}]</span>
      <span>{name}</span>
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}

const statusStyle: Record<Project["status"], string> = {
  active: "text-accent border-accent/40",
  "in-progress": "text-amber border-amber/40",
  shipped: "text-ink/70 border-line",
};

function CaseFile({ p, i }: { p: Project; i: number }) {
  return (
    <article
      id={`case-${p.id}`}
      className="group relative flex flex-col border border-line bg-panel/70 p-6 transition hover:border-accent/50"
    >
      {/* corner ticks */}
      <span className="absolute -left-px -top-px h-3 w-3 border-l border-t border-accent opacity-0 transition group-hover:opacity-100" />
      <span className="absolute -bottom-px -right-px h-3 w-3 border-b border-r border-accent opacity-0 transition group-hover:opacity-100" />

      <header className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-muted">
        <span>
          case-{hex(i)} · {p.year}
        </span>
        <span className={`border px-2 py-0.5 ${statusStyle[p.status]}`}>{p.status}</span>
      </header>

      <h3 className="mt-5 text-2xl font-bold tracking-tight">
        <DecryptedText text={p.name} speed={25} scrambleFrames={2} />
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{p.summary}</p>

      {p.role && (
        <p className="mt-4 font-mono text-xs leading-relaxed text-muted">
          <span className="text-ink/60">role:</span> {p.role}
        </p>
      )}

      {p.securityNotes.length > 0 && (
        <ul className="mt-5 space-y-1.5 border-l border-accent/30 pl-4 font-mono text-xs text-ink/80">
          {p.securityNotes.map((n) => (
            <li key={n}>
              <span className="text-accent">sec ▸</span> {n}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-6">
        <div className="flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span key={s} className="border border-line px-2 py-0.5 font-mono text-[11px] text-ink/70">
              {s}
            </span>
          ))}
        </div>
        {p.links.length > 0 && (
          <div className="mt-4 flex gap-4 font-mono text-xs">
            {p.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="text-accent hover:underline">
                {l.label} ↗
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Home() {
  const featured = projects.slice(0, 4);
  const archive = projects.slice(4);

  return (
    <>
      <ConsoleEgg />
      <Sidebar />

      {/* mobile top bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-bg/90 px-5 py-3 font-mono text-xs backdrop-blur lg:hidden">
        <span className="text-accent">{profile.handle}@portfolio</span>
        <a href={profile.resume} className="text-ink/80">resume ↗</a>
      </div>

      {/* one interactive dot grid behind the whole page */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 lg:left-64">
        <InteractiveGrid />
      </div>

      <main className="relative z-10 lg:pl-64">
        {/* ───────── HERO ───────── */}
        <section id="whoami" className="relative min-h-screen overflow-hidden border-b border-line px-6 pb-16 pt-10 md:px-12 xl:px-20">
          <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-muted">
            <span>{profile.name}® // portfolio</span>
            <span className="flex items-center gap-2">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" /> system: online
            </span>
          </div>

          <div className="relative z-10 mt-16 grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_300px] xl:mt-20 xl:grid-cols-[minmax(0,1fr)_340px]">
            <div>
              <p className="font-mono text-sm text-accent">&gt; {profile.role.toLowerCase()}</p>
              <h1 className="mt-6 text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl 2xl:text-8xl">
                <DecryptedText text="Building systems" />
                <br />
                <span className="text-muted">that </span>
                <DecryptedText text="/hold up." className="text-accent" />
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/75">{profile.tagline}</p>
              <div className="mt-10 flex flex-wrap gap-3 font-mono text-sm">
                <a href="#cases" className="bg-accent px-6 py-3 font-semibold text-[#04140a] transition hover:brightness-110">
                  view case files →
                </a>
                <a href={profile.resume} target="_blank" rel="noreferrer" className="border border-line px-6 py-3 text-ink transition hover:border-accent hover:text-accent">
                  download cv
                </a>
                <a href={profile.resumeFr} target="_blank" rel="noreferrer" className="border border-line px-6 py-3 text-ink transition hover:border-accent hover:text-accent">
                  cv (fr)
                </a>
              </div>
              <p className="mt-6 font-mono text-xs text-muted">▸ move your mouse anywhere · click empty space to ping</p>
            </div>
            <div data-no-ping>
              <IdBadge />
            </div>
          </div>
          <div className="relative z-10 mt-16" data-no-ping>
            <Shell />
          </div>
        </section>

        {/* ───────── TICKER ───────── */}
        <div className="overflow-hidden border-b border-line py-5" aria-hidden>
          <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-mono text-2xl font-semibold text-ink/25">
            {[...focus, ...focus].map((f, i) => (
              <span key={i} className="flex items-center gap-10">
                {f} <span className="text-accent/70">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* ───────── PROJECTS ───────── */}
        <section id="cases" className="border-b border-line px-6 py-24 md:px-12 xl:px-20">
          <SectionLabel index={0} name="case files" />
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
              Selected <span className="text-accent">/work</span>
            </h2>
            <p className="max-w-md text-ink/60">
              Each case file lists what I built, my role, and the security decisions behind it.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {featured.map((p, i) => (
              <CaseFile key={p.id} p={p} i={i} />
            ))}
          </div>

          {archive.length > 0 && (
            <div className="mt-12">
              <div className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">$ ls archive/</div>
              <div className="divide-y divide-line border-y border-line">
                {archive.map((p) => (
                  <div key={p.id} id={`case-${p.id}`} className="grid gap-2 py-4 font-mono text-sm md:grid-cols-[10rem_1fr_auto]">
                    <span className="text-accent">{p.name}</span>
                    <span className="text-ink/70">{p.summary}</span>
                    <span className="text-muted">{p.stack.join(" · ")}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* ───────── EXPERIENCE ───────── */}
        <section id="log" className="border-b border-line px-6 py-24 md:px-12 xl:px-20">
          <SectionLabel index={1} name="experience.log" />
          <h2 className="mb-12 text-4xl font-bold tracking-tight md:text-5xl">
            Access <span className="text-accent">/log</span>
          </h2>
          <ol className="relative space-y-10 border-l border-line pl-8">
            {experience.map((j) => (
              <li key={j.org} className="relative">
                <span className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 border border-accent bg-bg" />
                <div className="font-mono text-xs uppercase tracking-widest text-muted">
                  [{j.period || "—"}] · {j.location}
                </div>
                <h3 className="mt-2 text-xl font-semibold">
                  {j.title} <span className="text-muted">@</span> <span className="text-accent">{j.org}</span>
                </h3>
                <p className="mt-2 max-w-2xl text-ink/70">{j.summary}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ───────── STACK ───────── */}
        <section id="stack" className="border-b border-line px-6 py-24 md:px-12 xl:px-20">
          <SectionLabel index={2} name="stack & credentials" />
          <div className="grid gap-12 xl:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="mb-10 text-4xl font-bold tracking-tight md:text-5xl">
                Tool<span className="text-accent">/chain</span>
              </h2>
              <div className="grid border-l border-t border-line sm:grid-cols-2">
                {Object.entries(skills).map(([k, v]) => (
                  <div key={k} className="border-b border-r border-line bg-bg/30 p-5 transition-colors hover:bg-accent/5">
                    <div className="font-mono text-xs uppercase tracking-widest text-accent">{k}</div>
                    <div className="mt-3 text-ink/80">{v.join(" · ")}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-10 font-mono text-sm">
              <div>
                <div className="mb-4 text-xs uppercase tracking-widest text-muted">education</div>
                {education.map((e) => (
                  <div key={e.school} className="border-b border-line py-3">
                    <div className="text-ink">{e.school}</div>
                    <div className="text-ink/60">{e.detail}</div>
                    <div className="text-muted">{e.period}</div>
                  </div>
                ))}
              </div>
              <div>
                <div className="mb-4 text-xs uppercase tracking-widest text-muted">certifications</div>
                {certs.map((c) => (
                  <div key={c.name} className="flex items-center justify-between border-b border-line py-3">
                    <span className="text-ink/80">{c.name}</span>
                    <span className={c.status === "earned" ? "text-accent" : "text-amber"}>
                      [{c.status === "earned" ? "verified" : "queued"}]
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ───────── CONTACT ───────── */}
        <section id="contact" className="relative overflow-hidden px-6 py-28 md:px-12 xl:px-20">
          <div className="relative z-10">
          <SectionLabel index={3} name="open channel" />
          <h2 className="text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl">
            Let&apos;s <DecryptedText text="/connect." className="text-accent" />
          </h2>
          <p className="mt-8 max-w-xl text-lg text-ink/70">
            I&apos;m looking for internships in software development, security, and data for Winter and Summer 2027.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 font-mono text-sm">
            <a href={`mailto:${profile.email}`} className="bg-accent px-6 py-3 font-semibold text-[#04140a] hover:brightness-110">
              send message →
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="border border-line px-6 py-3 hover:border-accent hover:text-accent">
              linkedin ↗
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="border border-line px-6 py-3 hover:border-accent hover:text-accent">
              github ↗
            </a>
          </div>

          <footer className="mt-28 flex flex-wrap justify-between gap-4 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-widest text-muted">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <span>next.js · typescript · no trackers</span>
            <span>psst — open the console</span>
          </footer>
          </div>
        </section>
      </main>
    </>
  );
}
