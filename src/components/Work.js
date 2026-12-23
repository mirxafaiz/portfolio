import { projects } from "@/data/site";
import MaskText from "./MaskText";
import Reveal from "./Reveal";
import FeaturedProject from "./FeaturedProject";
import { GithubIcon } from "./Icons";

export default function Work() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" aria-labelledby="work-title" className="relative overflow-x-clip pt-28 md:pt-44">
      <div className="shell">
        <div className="mb-16 grid gap-6 md:mb-24 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="eyebrow mb-5">A selection of what I build</p>
            <h2 id="work-title">
              <MaskText
                lines={[
                  <>
                    <span className="text-paper">Selected</span> <span className="chrome">work.</span>
                  </>,
                ]}
                className="mega block text-[15vw] md:whitespace-nowrap md:text-[clamp(72px,8.4vw,136px)]"
              />
            </h2>
          </div>
          <Reveal as="p" delay={150} className="max-w-[260px] text-[15px] leading-relaxed text-paper/60">
            From storefronts to automations. Ideas, engineered into something people can actually use.
          </Reveal>
        </div>

        <div className="space-y-24 md:space-y-36">
          {featured.map((p, i) => (
            <FeaturedProject key={p.slug} project={p} index={i + 1} />
          ))}
        </div>

        {rest.length > 0 && (
          <div className="mt-24 grid gap-4 md:mt-32 md:grid-cols-2">
            {rest.map((p, i) => (
              <Reveal
                as="article"
                key={p.slug}
                delay={i * 80}
                className={`relative overflow-hidden rounded-[24px] border p-8 md:p-10 ${
                  p.placeholder ? "border-dashed border-paper/15 bg-transparent" : "border-line bg-ink-2"
                }`}
              >
                <p className="mb-6 flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.16em]">
                  <span className="text-lime">0{featured.length + i + 1}.</span>
                  <span className="text-paper/60">{p.label}</span>
                </p>
                <h3 className="text-3xl font-black uppercase tracking-[-0.04em] md:text-4xl">{p.name}</h3>
                <p className="mt-1 text-paper/70">{p.subtitle}</p>
                <p className="mt-5 max-w-md text-[15px] leading-relaxed text-paper/55">{p.description}</p>
                {p.source && (
                  <a
                    href={p.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-2 rounded-full border border-paper/20 px-5 py-3 text-sm font-medium transition-colors hover:border-lime hover:text-lime"
                  >
                    <GithubIcon />
                    Follow on GitHub
                  </a>
                )}
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
