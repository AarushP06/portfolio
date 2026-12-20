"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { profile, projects, skills } from "@/data/profile";

type Line = { kind: "in" | "out" | "err" | "ok"; content: ReactNode };

const PROMPT = `${profile.handle}@portfolio:~$`;

// Lines the shell types out on its own when it first scrolls into view.
const BOOT: string[] = ["whoami", "cat focus.txt"];

function run(raw: string): Line[] {
  const [cmd, ...args] = raw.trim().split(/\s+/);
  const arg = args.join(" ").toLowerCase();

  switch ((cmd ?? "").toLowerCase()) {
    case "":
      return [];
    case "help":
      return [
        { kind: "out", content: "available commands:" },
        ...[
          ["whoami", "who I am"],
          ["cat focus.txt", "what I'm into"],
          ["ls projects", "list projects"],
          ["open <name>", "jump to a project (e.g. open quantlab)"],
          ["skills", "tech I use"],
          ["resume [fr]", "download my CV (EN or FR)"],
          ["contact", "how to reach me"],
          ["clear", "clear the screen"],
        ].map(([c, d]) => ({
          kind: "out" as const,
          content: (
            <span>
              <span className="text-accent">{c.padEnd(16, " ")}</span>
              <span className="text-muted">{d}</span>
            </span>
          ),
        })),
      ];
    case "whoami":
      return [
        { kind: "ok", content: `${profile.name} — ${profile.role}` },
        ...profile.intro.map((t) => ({ kind: "out" as const, content: t })),
      ];
    case "cat":
      if (arg === "focus.txt")
        return [{ kind: "out", content: "appsec · cloud · microservices · data pipelines" }];
      return [{ kind: "err", content: `cat: ${args.join(" ")}: No such file or directory` }];
    case "ls":
      if (arg === "projects" || arg === "")
        return projects.map((p) => ({
          kind: "out" as const,
          content: (
            <span>
              <span className="text-accent">{p.id.padEnd(16, " ")}</span>
              <span className="text-muted">[{p.status}]</span> {p.name}
            </span>
          ),
        }));
      return [{ kind: "err", content: `ls: cannot access '${args.join(" ")}'` }];
    case "open": {
      const p = projects.find((x) => x.id === arg || x.name.toLowerCase() === arg);
      if (!p) return [{ kind: "err", content: `open: no project '${arg}'. try: ls projects` }];
      setTimeout(() => document.getElementById(`case-${p.id}`)?.scrollIntoView({ behavior: "smooth" }), 50);
      return [{ kind: "ok", content: `opening case file ${p.id}…` }];
    }
    case "skills":
      return Object.entries(skills).map(([k, v]) => ({
        kind: "out" as const,
        content: (
          <span>
            <span className="text-accent">{k.padEnd(11, " ")}</span>
            {v.join(", ")}
          </span>
        ),
      }));
    case "resume":
    case "cv": {
      const fr = ["fr", "french", "francais", "français"].includes(arg);
      const href = fr ? profile.resumeFr : profile.resume;
      const name = fr ? "resume-fr.pdf" : "resume.pdf";
      const opened = window.open(href, "_blank");
      if (opened) opened.opener = null;
      return [
        { kind: "ok", content: opened === null ? `${name} is ready:` : `opening ${name}…` },
        {
          kind: "out",
          content: (
            <a className="underline hover:text-accent" href={href} target="_blank" rel="noreferrer">
              ▸ click here if it didn&apos;t open
            </a>
          ),
        },
      ];
    }
    case "contact":
      return [
        { kind: "out", content: <a className="underline hover:text-accent" href={`mailto:${profile.email}`}>{profile.email}</a> },
        { kind: "out", content: <a className="underline hover:text-accent" href={profile.linkedin} target="_blank" rel="noreferrer">linkedin</a> },
        { kind: "out", content: <a className="underline hover:text-accent" href={profile.github} target="_blank" rel="noreferrer">github</a> },
      ];
    case "sudo":
      return [{ kind: "err", content: `${profile.handle} is not in the sudoers file. This incident will be reported.` }];
    case "flag":
    case "submit":
      return args[0] === "FLAG{h3llo_fr0m_th3_c0ns0le}"
        ? [{ kind: "ok", content: "✔ correct flag. nice — send me a message and mention it." }]
        : [{ kind: "err", content: "✘ wrong flag. hint: check the browser console." }];
    case "rm":
      return [{ kind: "err", content: "nice try." }];
    default:
      return [{ kind: "err", content: `${cmd}: command not found. type 'help'` }];
  }
}

export default function Shell() {
  const [lines, setLines] = useState<Line[]>([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIndex, setHIndex] = useState(-1);
  const [booting, setBooting] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const exec = (cmd: string) => {
    if (cmd.trim().toLowerCase() === "clear") {
      setLines([]);
      return;
    }
    // run the command right here, inside the keypress, so the browser lets it open new tabs
    const out = run(cmd);
    setLines((prev) => [...prev, { kind: "in", content: cmd }, ...out]);
  };

  // Type out the boot commands once the shell is visible.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    let cancelled = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const boot = async () => {
      for (const cmd of BOOT) {
        if (reduce) {
          exec(cmd);
          continue;
        }
        for (let i = 1; i <= cmd.length; i++) {
          if (cancelled) return;
          setInput(cmd.slice(0, i));
          await new Promise((r) => setTimeout(r, 55));
        }
        await new Promise((r) => setTimeout(r, 250));
        setInput("");
        exec(cmd);
        await new Promise((r) => setTimeout(r, 400));
      }
      setLines((prev) => [...prev, { kind: "out", content: <span className="text-muted">type &apos;help&apos; to look around ↓</span> }]);
      setBooting(false);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          boot();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines, input]);

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (booting) return;
    if (e.key === "Enter") {
      exec(input);
      if (input.trim()) setHistory((h) => [input, ...h]);
      setInput("");
      setHIndex(-1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(hIndex + 1, history.length - 1);
      if (history[next] !== undefined) {
        setHIndex(next);
        setInput(history[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = hIndex - 1;
      setHIndex(next);
      setInput(next >= 0 ? history[next] : "");
    }
  };

  const color: Record<Line["kind"], string> = {
    in: "text-ink",
    out: "text-ink/80",
    err: "text-danger",
    ok: "text-accent",
  };

  return (
    <div
      ref={wrapRef}
      className="border border-line bg-panel/90 font-mono text-[13px] shadow-[0_0_0_1px_rgba(74,222,128,0.04),0_30px_80px_-30px_rgba(74,222,128,0.15)]"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex items-center justify-between border-b border-line px-4 py-2 text-[11px] uppercase tracking-widest text-muted">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-danger/80" />
          <span className="h-2 w-2 rounded-full bg-amber/80" />
          <span className="h-2 w-2 rounded-full bg-accent/80" />
          <span className="ml-2">tty1 — {profile.handle}@portfolio</span>
        </span>
        <span>bash</span>
      </div>
      <div ref={bodyRef} className="h-72 overflow-y-auto px-4 py-3 leading-relaxed whitespace-pre-wrap">
        {lines.map((l, i) => (
          <div key={i} className={color[l.kind]}>
            {l.kind === "in" ? (
              <>
                <span className="text-accent">{PROMPT}</span> {l.content}
              </>
            ) : (
              l.content
            )}
          </div>
        ))}
        <div className="flex">
          <span className="text-accent">{PROMPT}</span>
          <span className="ml-2 relative flex-1">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => !booting && setInput(e.target.value)}
              onKeyDown={onKey}
              aria-label="terminal input"
              spellCheck={false}
              autoComplete="off"
              className="absolute inset-0 w-full bg-transparent opacity-0 outline-none"
            />
            <span>{input}</span>
            <span className="caret inline-block h-[1.1em] w-[0.6em] translate-y-[2px] bg-accent" />
          </span>
        </div>
      </div>
    </div>
  );
}
