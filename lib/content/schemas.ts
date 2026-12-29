import { z } from "zod";

// Shared by the site (lib/content/load.ts) and scripts/check-content.ts, which
// Node runs directly: keep imports relative or package-only (no "@/" aliases).

const text = z.string().trim().min(1);
const textList = z.array(text).min(1);

const notes = z.strictObject({ label: text, paragraphs: textList });
const reference = z.strictObject({ title: text, url: z.url({ protocol: /^https$/ }) });
const researchQuestion = z.strictObject({
  label: text,
  question: text,
  perspective: text,
  reading: text,
  guide: reference,
  paper: reference,
});
const interest = researchQuestion.extend({
  kind: z.enum(["readings", "agent", "permissions"]),
  before: text,
  after: text,
  action: text,
  reset: text,
});

export type Interest = z.infer<typeof interest>;

export const studioSchema = z.strictObject({
  title: text,
  description: text,
  intro: text,
  chat: z.strictObject({
    label: text, intro: text, prompts: textList, inputHint: text, notice: text,
  }),
  projects: z.strictObject({
    heading: text,
    accent: text,
    feature: text,
    featureLabel: text,
    featureDetails: text,
    orbit: z.strictObject({
      caption: text,
      description: text,
      control: text,
      approaching: text,
      closest: text,
      departing: text,
    }),
    groups: z.array(z.strictObject({ title: text, intro: text, slugs: textList })).min(1),
  }),
  skills: z.array(z.strictObject({
    visual: text,
    label: text,
    title: text,
    body: text,
    stack: text,
  })).length(5),
  about: textList,
  credentials: z.array(notes).min(1),
  jobs: z.array(z.strictObject({
    year: z.string().regex(/^\d{4}$/),
    dates: text,
    company: text,
    role: text,
    paragraphs: textList,
  })).min(1),
  interests: z.strictObject({
    intro: text,
    research: z.array(researchQuestion).min(1),
    example: z.strictObject({ label: text, question: text, intro: text }),
    topics: z.array(interest).length(3).refine(
      entries => new Set(entries.map(entry => entry.kind)).size === entries.length,
      "Each topic needs a distinct illustration.",
    ),
  }),
  contact: text,
});

export const profileSchema = z.strictObject({
  name: text,
  title: text,
  location: text,
  valueProposition: text,
  metaDescription: text,
  email: z.email(),
  links: z.strictObject({
    github: z.url(),
    linkedin: z.url(),
  }),
  resume: text.startsWith("/"),
  about: text,
  stats: z.array(z.strictObject({ value: text, label: text })).length(3),
  education: text,
  leadership: text,
  contact: z.strictObject({
    heading: text,
    subline: text,
  }),
});

export const settingsSchema = z.strictObject({
  chatEnabled: z.boolean(),
  showExperienceStartDate: z.boolean(),
  copyrightYear: z.number().int().min(2000),
});

export const skillsSchema = z.strictObject({
  groups: z
    .array(
      z.strictObject({
        name: text,
        items: z.array(z.strictObject({ name: text, details: textList.optional() })).min(1),
      }),
    )
    .min(1),
});

export const certificationsSchema = z.strictObject({
  certifications: z
    .array(z.strictObject({ name: text, issuer: text, year: z.number().int().min(2000) }))
    .min(1),
});

export const experienceSchema = z.strictObject({
  company: text,
  role: text,
  start: text,
  end: text,
  location: text,
  order: z.number().int().positive(),
  tags: textList,
  bullets: textList,
});

export const projectSchema = z
  .strictObject({
    slug: text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase kebab-case."),
    title: text,
    summary: text,
    stack: textList,
    outcomes: z.array(text),
    repoUrl: z.url().nullable(),
    demoUrl: z.url().nullable(),
    featured: z.boolean(),
    order: z.number().int().positive(),
    status: z.enum(["published", "draft"]),
    sanitized: z.boolean(),
    note: text.optional(),
  })
  .superRefine((project, context) => {
    if (project.sanitized && project.repoUrl !== null) {
      context.addIssue({
        code: "custom",
        path: ["repoUrl"],
        message: "Sanitized (employer) projects must have repoUrl: null.",
      });
    }
    if (project.sanitized && project.demoUrl !== null) {
      context.addIssue({
        code: "custom",
        path: ["demoUrl"],
        message: "Confidential projects must have demoUrl: null.",
      });
    }
  });

const panelSchema = z.strictObject({ title: text, points: textList });

export const aiWorkflowSchema = z.strictObject({
  title: text,
  intro: text,
  terminal: z.strictObject({
    command: text,
    caption: text,
    lines: textList,
  }),
  without: panelSchema,
  with: panelSchema,
  activityCaption: text,
});

export type Profile = z.infer<typeof profileSchema>;
export type Settings = z.infer<typeof settingsSchema>;
export type SkillGroup = z.infer<typeof skillsSchema>["groups"][number];
export type Certification = z.infer<typeof certificationsSchema>["certifications"][number];
export type Experience = z.infer<typeof experienceSchema>;
export type Project = z.infer<typeof projectSchema> & { body: string };
export type AiWorkflow = z.infer<typeof aiWorkflowSchema>;

/** One line per issue: `file: field.path: message`. */
export function formatIssues(file: string, error: z.ZodError): string[] {
  return error.issues.map((issue) => {
    const field = issue.path.length > 0 ? issue.path.join(".") : "(root)";
    return `${file}: ${field}: ${issue.message}`;
  });
}
