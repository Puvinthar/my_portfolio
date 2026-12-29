import { Marquee } from "@/components/motion/marquee";
import { MaskReveal } from "@/components/motion/mask-reveal";
import { SkillChips } from "@/components/sections/skill-chips";
import { getSkillGroups, getSkillNames } from "@/lib/content/load";
import { sectionLabel } from "@/lib/site";

export function Skills() {
  const groups = getSkillGroups();
  const names = getSkillNames();
  const half = Math.ceil(names.length / 2);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      tabIndex={-1}
      // Opaque and above Contact: this section is the curtain that lifts to reveal it.
      className="relative z-10 border-t border-border bg-bg py-section outline-none"
    >
      <div className="container-site">
        <p className="label-mono">{sectionLabel("skills")}</p>
        <MaskReveal split="words" className="mt-6">
          <h2 id="skills-heading" className="font-display text-h2 font-semibold text-fg">
            Skills
          </h2>
        </MaskReveal>
      </div>

      <div className="mt-16 flex flex-col gap-4 border-y border-border py-8">
        <Marquee
          items={names.slice(0, half)}
          decorative
          itemClassName="font-display text-3xl font-semibold tracking-tight text-fg-muted"
        />
        <Marquee
          items={names.slice(half)}
          direction={-1}
          decorative
          itemClassName="font-display text-3xl font-semibold tracking-tight text-fg-muted"
        />
      </div>

      <SkillChips className="container-site mt-16">
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group) => (
            <div key={group.name} data-skill-group>
              <h3 className="label-mono">{group.name}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    data-chip
                    className="relative rounded-md border border-border bg-surface px-4 py-2 text-sm text-fg"
                  >
                    <span
                      data-chip-glow
                      aria-hidden="true"
                      className="chip-glow pointer-events-none absolute -inset-px rounded-md opacity-0"
                    />
                    {item.name}
                    {item.details ? (
                      <span className="text-fg-muted"> ({item.details.join(", ")})</span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </SkillChips>
    </section>
  );
}
