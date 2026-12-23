"use client";

import { useState } from "react";
import { marquee } from "@/data/site";
import { Asterisk } from "./Icons";

function Row({ hidden }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {marquee.map((item) => (
        <li key={item} className="flex items-center gap-8 pr-8 text-[clamp(28px,5vw,64px)] font-black uppercase tracking-[-0.05em]">
          <span className="chrome">{item}</span>
          <Asterisk className="h-[0.55em] w-[0.55em] text-lime" />
        </li>
      ))}
    </ul>
  );
}

export default function Marquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div className={`relative mt-24 border-y border-line py-6 md:mt-32 md:py-8 ${paused ? "marquee-paused" : ""}`}>
      <p className="sr-only">Technologies: {marquee.join(", ")}</p>
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee-track flex w-max">
          <Row />
          <Row hidden />
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((v) => !v)}
        aria-pressed={paused}
        aria-label={paused ? "Play technology animation" : "Pause technology animation"}
        className="absolute -bottom-[22px] right-4 flex h-11 w-11 bg-ink items-center justify-center rounded-full border border-line text-paper/60 transition-colors hover:border-lime hover:text-lime"
      >
        {paused ? (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
        )}
      </button>
    </div>
  );
}
