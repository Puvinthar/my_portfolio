// Lines quoted from AGENTS.md and .cursor/rules (content/ai-workflow.mdx).
// Each line is in the HTML twice: once for screen readers, once (aria-hidden)
// for the per-character typing animation in <AiSplit>.
export function TerminalTyping({
  command,
  caption,
  lines,
  className = "",
}: {
  command: string;
  caption: string;
  lines: readonly string[];
  className?: string;
}) {
  return (
    <figure data-terminal className={`overflow-hidden rounded-md border border-border bg-bg ${className}`}>
      <div className="flex items-center gap-2 border-b border-border px-4 py-2">
        <span aria-hidden="true" className="size-2 rounded-full bg-fg-muted/40" />
        <span aria-hidden="true" className="size-2 rounded-full bg-fg-muted/40" />
        <span aria-hidden="true" className="size-2 rounded-full bg-fg-muted/40" />
        <figcaption className="label-mono ml-2">{caption}</figcaption>
      </div>
      <div className="p-4 font-mono text-xs leading-relaxed md:text-sm">
        <p className="text-fg-muted">
          <span className="sr-only">{command}</span>
          <span aria-hidden="true" data-terminal-line>
            {command}
          </span>
        </p>
        <ol className="mt-2 flex flex-col gap-2 text-fg">
          {lines.map((line) => (
            <li key={line} className="flex gap-2">
              <span aria-hidden="true" className="text-fg-muted">
                ›
              </span>
              <span>
                <span className="sr-only">{line}</span>
                <span aria-hidden="true" data-terminal-line>
                  {line}
                </span>
              </span>
            </li>
          ))}
        </ol>
        <span aria-hidden="true" className="animate-caret mt-2 inline-block h-4 w-2 bg-fg align-middle" />
      </div>
    </figure>
  );
}
