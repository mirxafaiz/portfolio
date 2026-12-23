import { stack } from "@/data/site";
import MaskText from "./MaskText";
import Reveal from "./Reveal";

export default function Stack() {
  return (
    <section id="skills" aria-labelledby="stack-title" className="relative pt-28 md:pt-40">
      <div className="shell">
        <div className="mb-12 grid gap-6 md:mb-16 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="eyebrow mb-4">Skills &amp; technologies</p>
            <h2 id="stack-title">
              <MaskText lines={["The stack."]} className="mega block text-[16vw] md:text-[clamp(80px,9vw,140px)]" lineClassName="chrome" />
            </h2>
          </div>
          <p className="flex max-w-xs items-center gap-3 text-sm text-paper/60">
            <span className="h-2 w-2 shrink-0 rounded-full bg-lime" />
            Marked tools are the ones I used to build and ship NEXORA.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stack.map((g, gi) => (
            <Reveal
              key={g.group}
              delay={gi * 90}
              className="group relative overflow-hidden rounded-[22px] border border-line bg-ink-2 p-6 transition-colors duration-500 hover:border-lime/40"
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-lime/0 blur-3xl transition-colors duration-700 group-hover:bg-lime/15" />
              <div className="mb-8 flex items-baseline justify-between">
                <h3 className="text-lg font-bold tracking-tight">{g.group}</h3>
                <span className="eyebrow tabular-nums">0{gi + 1}</span>
              </div>
              <ul className="space-y-2.5">
                {g.items.map((it) => (
                  <li key={it.name} className="flex items-center justify-between border-b border-line pb-2.5 text-[15px] text-paper/80 last:border-0">
                    {it.name}
                    {it.shipped ? (
                      <span className="flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.14em] text-lime">
                        <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                        <span className="sr-only">Used in NEXORA</span>
                        <span aria-hidden="true">Shipped</span>
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
