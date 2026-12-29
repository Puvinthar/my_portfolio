import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";
import type { z } from "zod";
import {
  aiWorkflowSchema,
  certificationsSchema,
  experienceSchema,
  formatIssues,
  profileSchema,
  projectSchema,
  settingsSchema,
  skillsSchema,
  studioSchema,
  type AiWorkflow,
  type Certification,
  type Experience,
  type Profile,
  type Project,
  type Settings,
  type SkillGroup,
} from "@/lib/content/schemas";

// Server-only reader for /content. Files are validated with the same schemas as
// `pnpm check:content`, so an invalid edit fails the build with a clear message.

const CONTENT_DIR = path.join(process.cwd(), "content");

function parse<T>(schema: z.ZodType<T>, file: string, data: unknown): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid content:\n${formatIssues(file, result.error).join("\n")}`);
  }
  return result.data;
}

function readJson<T>(schema: z.ZodType<T>, file: string): T {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf8");
  return parse(schema, `content/${file}`, JSON.parse(raw));
}

function listFiles(dir: string, extension: string): string[] {
  return fs
    .readdirSync(path.join(CONTENT_DIR, dir))
    .filter((name) => name.endsWith(extension))
    .sort();
}

export const getProfile = cache((): Profile => readJson(profileSchema, "profile.json"));

export const getStudio = cache(() => readJson(studioSchema, "studio.json"));

export const getSettings = cache((): Settings => readJson(settingsSchema, "settings.json"));

export const getSkillGroups = cache(
  (): SkillGroup[] => readJson(skillsSchema, "skills.json").groups,
);

/** Every skill name, in group order. Feeds the stack marquees. */
export const getSkillNames = cache((): string[] =>
  getSkillGroups().flatMap((group) => group.items.map((item) => item.name)),
);

export const getCertifications = cache(
  (): Certification[] => readJson(certificationsSchema, "certifications.json").certifications,
);

export const getExperience = cache((): Experience[] =>
  listFiles("experience", ".json")
    .map((name) => readJson(experienceSchema, `experience/${name}`))
    .toSorted((a, b) => a.order - b.order),
);

export const getProjects = cache((): Project[] =>
  listFiles("projects", ".mdx")
    .map((name) => {
      const file = `content/projects/${name}`;
      const { data, content } = matter(fs.readFileSync(path.join(CONTENT_DIR, "projects", name), "utf8"));
      return { ...parse(projectSchema, file, data), body: content.trim() };
    })
    .filter((project) => project.status === "published")
    .toSorted((a, b) => a.order - b.order),
);

export const getAiWorkflow = cache((): AiWorkflow => {
  const { data } = matter(fs.readFileSync(path.join(CONTENT_DIR, "ai-workflow.mdx"), "utf8"));
  return parse(aiWorkflowSchema, "content/ai-workflow.mdx", data);
});
