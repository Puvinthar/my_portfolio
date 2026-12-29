import { Marquee } from "@/components/motion/marquee";
import { MaskReveal } from "@/components/motion/mask-reveal";
import { HeroReveal } from "@/components/sections/hero-reveal";
import { getProfile, getSkillNames } from "@/lib/content/load";
import { sectionLabel } from "@/lib/site";

export function Hero() {
  const profile = getProfile();

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      tabIndex={-1}
      className="relative z-0 outline-none"
    >
      <HeroReveal className="relative min-h-svh overflow-hidden">
        <div data-hero-inner className="relative flex min-h-svh flex-col">
          <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
          <div
            data-hero-glow
            aria-hidden="true"
            className="hero-glow pointer-events-none absolute top-0 left-0 hidden size-[40rem] rounded-full md:block noscript:hidden"
          />

          <div
            data-reveal="hero"
            className="container-site relative flex flex-1 flex-col justify-end pt-32 pb-12 md:pb-16"
          >
            <p className="label-mono">{sectionLabel("top")}</p>
            <MaskReveal split="chars" on="load" className="mt-6">
              <h1 id="hero-heading" className="font-display text-hero font-semibold text-fg">
                {profile.name}
              </h1>
            </MaskReveal>
            <div data-hero-rule className="mt-8 h-px w-full bg-accent-gradient md:mt-12" />
            <div className="mt-8 grid gap-6 md:grid-cols-12 md:items-end">
              <MaskReveal split="lines" on="load" delay={0.3} className="md:col-span-5">
                <p className="font-display text-2xl font-medium tracking-tight text-fg">
                  {profile.title}
                </p>
              </MaskReveal>
              <p
                data-hero-fade
                className="max-w-[62ch] text-body text-fg-muted md:col-span-6 md:col-start-7"
              >
                {profile.valueProposition}
              </p>
            </div>
          </div>

          <div className="relative border-t border-border py-6">
            <Marquee
              items={getSkillNames()}
              label="Tech stack"
              itemClassName="font-mono text-sm uppercase tracking-[0.14em] text-fg-muted"
            />
          </div>
        </div>

        <div
          data-hero-dim
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-bg opacity-0"
        />
      </HeroReveal>
    </section>
  );
}
