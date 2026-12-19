"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*<>/\\{}[]=+";

type Props = {
  text: string;
  /** ms between frames */
  speed?: number;
  /** frames each character scrambles before it locks in */
  scrambleFrames?: number;
  /** re-run the effect when hovered */
  replayOnHover?: boolean;
  className?: string;
};

/** Scrambles random glyphs, then resolves the text left to right. */
export default function DecryptedText({
  text,
  speed = 35,
  scrambleFrames = 3,
  replayOnHover = true,
  className,
}: Props) {
  const [output, setOutput] = useState<string>(text);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const run = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (timer.current) clearInterval(timer.current);
    let frame = 0;
    const total = text.length * scrambleFrames;
    timer.current = setInterval(() => {
      const locked = Math.floor(frame / scrambleFrames);
      setOutput(
        text
          .split("")
          .map((ch, i) => {
            if (ch === " " || i < locked) return ch;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join(""),
      );
      frame++;
      if (frame > total) {
        if (timer.current) clearInterval(timer.current);
        setOutput(text);
      }
    }, speed);
  };

  useEffect(() => {
    run();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span
      className={className}
      aria-label={text}
      onMouseEnter={replayOnHover ? run : undefined}
    >
      <span aria-hidden>{output}</span>
    </span>
  );
}
