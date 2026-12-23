import { nav, site } from "@/data/site";
import { ArrowUp, ArrowUpRight, GithubIcon, LinkedinIcon, MailIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-line pt-16 md:mt-44">
      <div className="shell">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm text-paper/55">Connect with me</p>
            <a href={`mailto:${site.email}`} className="link-sweep inline-block py-2 text-[clamp(22px,3.3vw,44px)] font-medium tracking-[-0.03em]">
              {site.email.split("@")[0]}
              <wbr />@{site.email.split("@")[1]}
            </a>
            <nav aria-label="Footer navigation" className="mt-8">
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper/60">
                {nav.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="inline-flex min-h-11 items-center transition-colors hover:text-lime">{n.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="md:text-right">
            <h2 className="text-3xl font-semibold tracking-[-0.03em]">Let&apos;s build something.</h2>
            <p className="mt-3 text-paper/55">
              Open to internships, freelance work
              <br />
              and thoughtful collaborations.
            </p>
            <a href="#contact" className="group mt-6 inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-semibold text-ink">
              Get in touch
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </a>
            <ul className="mt-6 flex gap-3 md:justify-end">
              <li><a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex h-11 w-11 items-center justify-center rounded-full border border-line hover:border-lime hover:text-lime"><GithubIcon /></a></li>
              <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-11 w-11 items-center justify-center rounded-full border border-line hover:border-lime hover:text-lime"><LinkedinIcon /></a></li>
              <li><a href={`mailto:${site.email}`} aria-label="Email" className="flex h-11 w-11 items-center justify-center rounded-full border border-line hover:border-lime hover:text-lime"><MailIcon /></a></li>
            </ul>
          </div>
        </div>
      </div>

      <p className="mega chrome mt-16 select-none whitespace-nowrap pb-[0.06em] text-center text-[15.5vw] leading-[0.9]" aria-hidden="true">
        Mirza Faiz
      </p>

      <div className="shell flex items-center justify-between border-t border-line py-3 text-xs text-paper/60">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <a href="#home" className="flex min-h-11 items-center gap-2 transition-colors hover:text-lime">
          Back to top
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
