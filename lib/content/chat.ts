import { getProfile, getProjects, getSettings, getStudio } from "./load";
import profile from "../../content/chat-profile.json";
import { indexSchema, type Entry } from "../../worker/chat";

export function chatIndex(): Entry[] {
  if (!getSettings().chatEnabled) return [];
  const { name, location, email, links } = getProfile();
  const { intro, about, credentials, jobs, projects, skills, interests, contact } = getStudio();
  const current = jobs[0];
  const listed = [projects.feature, ...projects.groups.flatMap(group => group.slugs)];
  const work = getProjects().filter(project => listed.includes(project.slug));
  const studies = [...interests.research, ...interests.topics];

  return [
    { title: name, href: "#home", text: [current.role + " at " + current.company, location, intro].join("\n") },
    ...indexSchema.parse(profile),
    { title: "About", href: "#about", text: about.join("\n\n") },
    ...credentials.map(item => ({ title: item.label, href: "#about", text: item.paragraphs.join("\n") })),
    { title: "Experience", href: "#experience", text: jobs.map(job =>
      job.role + " at " + job.company + " · " + job.dates + "\n" + job.paragraphs.join(" ")
    ).join("\n\n") },
    { title: "Projects", href: "#projects", text: work.map(p => p.title).join(" · ") },
    ...work.map(p => ({
      title: p.title, href: "#" + p.slug,
      text: [p.slug === projects.feature ? projects.featureLabel : "", p.summary, p.stack.join(" · "), p.body]
        .filter(Boolean).join("\n\n"),
    })),
    { title: "Skills", href: "#skills", text: skills.map(item => item.label + " · " + item.stack).join("\n\n") },
    ...skills.map(item => ({ title: item.label, href: "#skills", text: item.body + "\n\n" + item.stack })),
    { title: "Interests", href: "#lab", text: interests.intro + "\n\n" + studies.map(s => s.label).join("\n") },
    ...studies.map(item => ({
      title: item.label, href: "#lab", text: [item.question, item.perspective, item.reading].join("\n\n"),
      paper: item.paper, guide: item.guide,
    })),
    { title: "Contact", href: "#contact", text: email + "\n" + contact,
      links: [{ title: "GitHub", url: links.github }, { title: "LinkedIn", url: links.linkedin }] },
  ];
}
