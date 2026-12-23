"use client";

import { useState } from "react";
import { site } from "@/data/site";
import MaskText from "./MaskText";
import Reveal from "./Reveal";
import { ArrowUpRight, GithubIcon, LinkedinIcon, MailIcon } from "./Icons";

const fieldBase =
  "w-full rounded-lg border border-transparent bg-ink-3 px-4 py-3.5 text-[15px] text-paper placeholder:text-paper/60 transition-colors focus:border-lime/60 focus:outline-none aria-[invalid=true]:border-danger/70";

export default function Contact() {
  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({});

  const onSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const next = {};
    if (!name) next.name = "Please add your name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Please add a valid email address.";
    if (message.length < 10) next.message = "A few more words, please (10+ characters).";
    setErrors(next);
    const firstInvalid = ["name", "email", "message"].find((k) => next[k]);
    if (firstInvalid) {
      setStatus("error");
      e.currentTarget.elements.namedItem(firstInvalid)?.focus();
      return;
    }
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
    e.currentTarget.reset();
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden pt-28 md:pt-44">
      <div className="shell grid gap-16 lg:grid-cols-2 lg:gap-12">
        <div className="relative">
          <div className="dot-globe pointer-events-none absolute left-[10%] top-[6%] aspect-square w-[min(90vw,520px)] rounded-full border border-line opacity-70" aria-hidden="true" />
          <div className="relative">
            <p className="eyebrow mb-5">Let&apos;s collaborate</p>
            <h2 id="contact-title">
              <MaskText lines={["Get in touch."]} className="block text-[clamp(52px,7vw,96px)] font-semibold leading-[0.95] tracking-[-0.05em]" lineClassName="chrome" />
            </h2>
            <Reveal as="p" delay={100} className="mt-8 text-lg leading-relaxed text-paper/65">
              Have an idea, a role or a project in mind?
              <br />
              Let&apos;s make something that works.
            </Reveal>

            <Reveal delay={160} className="mt-10">
              <p className="mb-2 text-sm text-paper/55">Email</p>
              <a href={`mailto:${site.email}`} className="link-sweep inline-flex min-h-11 items-center gap-3 text-xl text-paper">
                {site.email}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Reveal>

            <Reveal delay={220} className="mt-10">
              <p className="mb-3 text-sm text-paper/55">Find me online</p>
              <ul className="flex gap-3">
                <li>
                  <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-colors hover:border-lime hover:text-lime">
                    <GithubIcon />
                  </a>
                </li>
                <li>
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-colors hover:border-lime hover:text-lime">
                    <LinkedinIcon />
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} aria-label="Email" className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-colors hover:border-lime hover:text-lime">
                    <MailIcon />
                  </a>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>

        <Reveal delay={120}>
          <form onSubmit={onSubmit} noValidate className="space-y-6" aria-describedby="form-status">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2.5 block text-sm font-medium">Your name</label>
                <input id="name" name="name" autoComplete="name" placeholder="Your name" className={fieldBase} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
                {errors.name && <p id="name-err" className="mt-2 text-sm text-danger">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="mb-2.5 block text-sm font-medium">Email address</label>
                <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" className={fieldBase} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
                {errors.email && <p id="email-err" className="mt-2 text-sm text-danger">{errors.email}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="message" className="mb-2.5 block text-sm font-medium">Message</label>
              <textarea id="message" name="message" rows={7} placeholder="Tell me a little about your idea..." className={`${fieldBase} resize-y`} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} />
              {errors.message && <p id="message-err" className="mt-2 text-sm text-danger">{errors.message}</p>}
            </div>
            <button type="submit" className="group flex w-full items-center justify-center gap-3 rounded-lg bg-paper py-4 text-[15px] font-medium text-ink transition-colors hover:bg-lime">
              Send message
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </button>
            <p id="form-status" role="status" className="text-center text-xs text-paper/60">
              {status === "sent"
                ? "Your email app should open with the message ready to send."
                : status === "error"
                  ? "Please fix the highlighted fields."
                  : "A good conversation is where great work begins."}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
