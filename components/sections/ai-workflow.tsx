import type { ReactNode } from "react";
import { MaskReveal } from "@/components/motion/mask-reveal";
import { AiSplit } from "@/components/sections/ai-split";
import { CommitGrid } from "@/components/sections/commit-grid";
import { TerminalTyping } from "@/components/sections/terminal-typing";
import { getAiWorkflow } from "@/lib/content/load";
import { sectionLabel } from "@/lib/site";

function Panel({
  title,
  points,
  visual,
  className,
}: {
  title: string;
  points: readonly string[];
  visual?: ReactNode;
  className: string;
}) {
  return (
    <div className={`@container rounded-lg border border-border p-8 md:p-12 ${className}`}>
      <div className="grid h-full gap-8 @3xl:grid-cols-2 @3xl:items-center">
        <div>
          <p className="label-mono">{title}</p>
          <ul className="mt-4 flex flex-col gap-3">
            {points.map((point) => (
              <li key={point} className="font-display text-2xl font-medium tracking-tight text-fg">
                {point}
              </li>
            ))}
          </ul>
        </div>
        {visual ? <div>{visual}</div> : null}
      </div>
    </div>
  );
}

export function AiWorkflow() {
  const workflow = getAiWorkflow();

  return (
    <section
      id="ai-workflow"
      aria-labelledby="ai-workflow-heading"
      tabIndex={-1}
      className="relative border-t border-border outline-none"
    >
      <AiSplit className="container-site flex min-h-svh flex-col justify-center gap-12 py-section md:py-24">
        <div>
          <p className="label-mono">{sectionLabel("ai-workflow")}</p>
          <MaskReveal split="words" className="mt-6">
            <h2 id="ai-workflow-heading" className="font-display text-h2 font-semibold text-fg">
              {workflow.title}
            </h2>
          </MaskReveal>
          <p className="mt-6 max-w-[62ch] text-body text-fg-muted">{workflow.intro}</p>
        </div>

        <div data-split-stage className="relative grid gap-6 rounded-lg md:grid-cols-2">
          <Panel
            title={workflow.without.title}
            points={workflow.without.points}
            className="bg-surface md:min-h-[32rem]"
          />

          <div data-split-overlay>
            <div data-split-overlay-inner>
              <Panel
                title={workflow.with.title}
                points={workflow.with.points}
                className="h-full bg-surface-2"
                visual={
                  <div className="flex flex-col gap-6">
                    <TerminalTyping
                      command={workflow.terminal.command}
                      caption={workflow.terminal.caption}
                      lines={workflow.terminal.lines}
                    />
                    <CommitGrid caption={workflow.activityCaption} />
                  </div>
                }
              />
            </div>
            <div
              data-split-divider
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-px bg-accent-gradient"
            />
          </div>
        </div>
      </AiSplit>
    </section>
  );
}
