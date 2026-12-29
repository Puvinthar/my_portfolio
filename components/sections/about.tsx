import { MaskReveal } from "@/components/motion/mask-reveal";
import { AboutMotion } from "@/components/sections/about-motion";
import { EtlPipeline } from "@/components/sections/etl-pipeline";
import { getCertifications, getProfile } from "@/lib/content/load";
import { sectionLabel } from "@/lib/site";

const STAT_PATTERN = /^(\D*)(\d+)(.*)$/;

/** Count-up attributes for values like "~150"; short or non-numeric ones stay static. */
function countAttributes(value: string) {
  const match = STAT_PATTERN.exec(value);
  if (!match || Number(match[2]) < 10) return {};
  return { "data-count-to": match[2], "data-prefix": match[1], "data-suffix": match[3] };
}

export function About() {
  const profile = getProfile();
  const certifications = getCertifications();

  const facts = [
    { term: "Location", detail: profile.location },
    { term: "Education", detail: profile.education },
    { term: "Leadership", detail: profile.leadership },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      tabIndex={-1}
      // Opaque so the pinned hero never shows through as About slides over it.
      className="relative z-10 border-t border-border bg-bg py-section outline-none"
    >
      <AboutMotion className="container-site">
        <p className="label-mono">{sectionLabel("about")}</p>
        <MaskReveal split="words" className="mt-6">
          <h2 id="about-heading" className="font-display text-h2 font-semibold text-fg">
            About
          </h2>
        </MaskReveal>

        <div data-about-story className="mt-16 grid items-center gap-12 md:grid-cols-12">
          <p
            data-scrub-words
            className="font-display text-2xl font-medium tracking-tight text-fg md:col-span-5"
          >
            {profile.about}
          </p>
          <EtlPipeline className="md:col-span-7" />
        </div>

        <dl className="mt-24 grid gap-8 border-t border-border pt-12 sm:grid-cols-3">
          {profile.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-2">
              <dt className="label-mono">{stat.label}</dt>
              <dd
                {...countAttributes(stat.value)}
                className="font-display text-h2 font-semibold text-fg tabular-nums"
              >
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <dl className="mt-16 grid gap-8 border-t border-border pt-12 md:grid-cols-2">
          {facts.map((fact) => (
            <div key={fact.term} className="flex flex-col gap-2">
              <dt className="label-mono">{fact.term}</dt>
              <dd className="max-w-[62ch] text-body text-fg-muted">{fact.detail}</dd>
            </div>
          ))}
          <div className="flex flex-col gap-2">
            <dt className="label-mono">Certifications</dt>
            <dd>
              <ul className="flex flex-col gap-1 text-body text-fg-muted">
                {certifications.map((certification) => (
                  <li key={certification.name}>
                    {certification.name} · {certification.issuer} · {certification.year}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </AboutMotion>
    </section>
  );
}
