"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import Reveal from "./Reveal";
import { ArrowUpRight, GithubIcon } from "./Icons";

export default function FeaturedProject({ project: p, index }) {
  const [shot, setShot] = useState(0);
  const frameRef = useRef(null);
  const current = p.shots[shot];
  const isPortrait = current.h > current.w;

  const onMove = (e) => {
    const el = frameRef.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1200px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) rotateZ(-1.2deg)`;
  };

  const onLeave = () => {
    if (frameRef.current) frameRef.current.style.transform = "perspective(1200px) rotateY(-6deg) rotateX(2deg) rotateZ(-1.2deg)";
  };

  return (
    <article aria-labelledby={`${p.slug}-title`} className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
      <Reveal className="relative">
        <div className="pointer-events-none absolute inset-0 rounded-full bg-lime/10 md:-inset-10 blur-[90px]" aria-hidden="true" />
        <div onMouseMove={onMove} onMouseLeave={onLeave} className="relative">
          <div
            ref={frameRef}
            className="relative overflow-hidden rounded-[22px] border border-lime/30 bg-ink-3 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] transition-transform duration-300 ease-out"
            style={{ transform: "perspective(1200px) rotateY(-6deg) rotateX(2deg) rotateZ(-1.2deg)" }}
          >
            <div className="flex items-center gap-2 border-b border-line bg-ink-2 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-paper/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-paper/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-paper/15" />
              <span className="ml-3 truncate rounded-full bg-ink-3 px-3 py-1 text-[12px] text-paper/60">
                {p.live?.replace("https://", "")}
              </span>
            </div>
            <div className={`relative aspect-[16/10] ${isPortrait ? "bg-[radial-gradient(circle_at_50%_40%,#2a1410,#0b0b0c_70%)]" : "bg-white"}`}>
              {p.shots.map((s, i) => (
                <Image
                  key={s.src}
                  src={s.src}
                  alt={s.alt}
                  fill
                  sizes="(max-width: 1024px) 92vw, 52vw"
                  className={`transition-opacity duration-700 ${s.h > s.w ? "object-contain py-4" : "object-cover object-top"} ${
                    i === shot ? "opacity-100" : "opacity-0"
                  }`}
                  aria-hidden={i !== shot}
                />
              ))}
            </div>
          </div>

          <span className="absolute left-5 top-16 rounded-full bg-ink/80 px-3 py-1.5 text-[12px] font-medium uppercase tracking-[0.16em] text-paper/80 backdrop-blur">
            {p.name} / Live build
          </span>
        </div>

        <div role="tablist" aria-label={`${p.name} screenshots`} className="mt-8 flex flex-wrap gap-2">
          {p.shots.map((s, i) => (
            <button
              key={s.label}
              role="tab"
              type="button"
              aria-selected={i === shot}
              onClick={() => setShot(i)}
              className={`min-h-11 rounded-full border px-5 text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                i === shot ? "border-lime bg-lime text-ink" : "border-line text-paper/70 hover:border-paper/40"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal delay={120}>
        <div className="mb-6 h-px w-full bg-gradient-to-r from-paper/40 via-line to-transparent" />
        <p className="mb-5 flex items-center gap-4 text-[12px] font-medium uppercase tracking-[0.16em]">
          <span className="text-lime">0{index}.</span>
          <span className="text-paper/60">{p.label}</span>
        </p>
        <h3 id={`${p.slug}-title`} className="text-[clamp(48px,7vw,96px)] font-black uppercase leading-[0.9] tracking-[-0.06em]">
          {p.name}
        </h3>
        <p className="mt-3 text-lg text-paper">{p.subtitle}</p>
        <p className="mt-1 text-[15px] text-paper/55">{p.tagline}</p>
        <p className="mt-6 text-[15px] leading-[1.8] text-paper/60">{p.description}</p>

        <ul className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-3" aria-label="Store categories">
          {p.categories.map((c) => (
            <li key={c} className="rounded-xl border border-line bg-ink-2 px-3 py-2.5 text-[12px] text-paper/75">
              {c}
            </li>
          ))}
        </ul>

        <details className="group mt-7 border-y border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-sm font-medium text-paper/85 [&::-webkit-details-marker]:hidden">
            Highlights &amp; stack
            <span className="text-lime transition-transform duration-300 group-open:rotate-45">+</span>
          </summary>
          <ul className="space-y-2 pb-5 text-[14px] text-paper/65">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-lime" />
                {h}
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-2 pb-5" aria-label="Technologies used">
            {p.stack.map((t) => (
              <li key={t} className="text-[12px] text-paper/70">
                <span className="text-lime">+</span> {t}
              </li>
            ))}
          </ul>
        </details>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={p.live}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            View live project
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
          </a>
          <a
            href={p.source}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-6 py-3 text-sm font-semibold transition-colors hover:border-lime hover:text-lime"
          >
            <GithubIcon />
            Source code
          </a>
        </div>
      </Reveal>
    </article>
  );
}
