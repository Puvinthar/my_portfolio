// Validates /content: schema per file type, sanitized projects without repos,
// the confidentiality blocklist and leftover placeholder text.
// Run with `pnpm check:content` (Node runs this file directly, no build step).

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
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
} from "../lib/content/schemas.ts";

const ROOT = process.cwd();
const CONTENT_DIR = path.join(ROOT, "content");
const BLOCKLIST_FILE = path.join(ROOT, "scripts", "blocklist.txt");

const FORBIDDEN = [/\btodo\b/i, /lorem/i, /placeholder/i, /coming soon/i];

const errors: string[] = [];
let checked = 0;

function relative(file: string): string {
  return path.relative(ROOT, file).split(path.sep).join("/");
}

function readText(file: string): string | null {
  try {
    return fs.readFileSync(file, "utf8");
  } catch {
    errors.push(`${relative(file)}: (file): missing or unreadable`);
    return null;
  }
}

function listFiles(dir: string, extension: string): string[] {
  const full = path.join(CONTENT_DIR, dir);
  if (!fs.existsSync(full)) {
    errors.push(`${relative(full)}: (dir): missing`);
    return [];
  }
  return fs
    .readdirSync(full)
    .filter((name) => name.endsWith(extension))
    .sort()
    .map((name) => path.join(full, name));
}

function validate(schema: z.ZodType, file: string, data: unknown): void {
  const result = schema.safeParse(data);
  if (!result.success) errors.push(...formatIssues(relative(file), result.error));
}

function checkJson(schema: z.ZodType, file: string): void {
  const raw = readText(file);
  if (raw === null) return;
  checked += 1;
  try {
    validate(schema, file, JSON.parse(raw));
  } catch (error) {
    errors.push(`${relative(file)}: (json): ${error instanceof Error ? error.message : String(error)}`);
  }
}

function checkMdx(schema: z.ZodType, file: string): Record<string, unknown> | null {
  const raw = readText(file);
  if (raw === null) return null;
  checked += 1;
  try {
    const { data } = matter(raw);
    validate(schema, file, data);
    return data;
  } catch (error) {
    errors.push(`${relative(file)}: (frontmatter): ${error instanceof Error ? error.message : String(error)}`);
    return null;
  }
}

function loadBlocklist(): string[] {
  const raw = readText(BLOCKLIST_FILE);
  if (raw === null) return [];
  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith("#"))
    .map((term) => term.toLowerCase());
}

function allContentFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? allContentFiles(full) : [full];
  });
}

function scanText(blocklist: string[]): void {
  for (const file of allContentFiles(CONTENT_DIR)) {
    const raw = readText(file);
    if (raw === null) continue;
    raw.split(/\r?\n/).forEach((line, index) => {
      const where = `${relative(file)}:${index + 1}`;
      const lower = line.toLowerCase();
      for (const term of blocklist) {
        if (lower.includes(term)) errors.push(`${where}: (text): contains blocklisted term "${term}"`);
      }
      for (const pattern of FORBIDDEN) {
        const match = pattern.exec(line);
        if (match) errors.push(`${where}: (text): contains placeholder text "${match[0]}"`);
      }
    });
  }
}

checkJson(profileSchema, path.join(CONTENT_DIR, "profile.json"));
checkJson(studioSchema, path.join(CONTENT_DIR, "studio.json"));
checkJson(settingsSchema, path.join(CONTENT_DIR, "settings.json"));
checkJson(skillsSchema, path.join(CONTENT_DIR, "skills.json"));
checkJson(certificationsSchema, path.join(CONTENT_DIR, "certifications.json"));

for (const file of listFiles("experience", ".json")) checkJson(experienceSchema, file);

for (const file of listFiles("projects", ".mdx")) {
  const data = checkMdx(projectSchema, file);
  const expected = path.basename(file, ".mdx");
  if (data && data.slug !== expected) {
    errors.push(`${relative(file)}: slug: must match the file name ("${expected}")`);
  }
}

checkMdx(aiWorkflowSchema, path.join(CONTENT_DIR, "ai-workflow.mdx"));

scanText(loadBlocklist());

if (errors.length > 0) {
  console.error(`check:content failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`  ${error}`);
  process.exitCode = 1;
} else {
  console.log(`check:content passed (${checked} files).`);
}
