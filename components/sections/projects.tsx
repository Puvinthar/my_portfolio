import { OrbitStudy } from "@/components/studio/orbit-study";
import { getProjects, getStudio } from "@/lib/content/load";
import type { Project } from "@/lib/content/schemas";

function ProjectNotes({ project }: { project: Project }) {
  return (
    <>
      {project.body.split(/\r?\n\r?\n/).filter(Boolean).map(text => (
        <p key={text}>{text}</p>
      ))}
      <div className="stack">{project.stack.join(" · ")}</div>
    </>
  );
}

export function Projects() {
  const index = getStudio().projects;
  const projects = new Map(getProjects().map(project => [project.slug, project]));

  function published(slug: string) {
    const project = projects.get(slug);
    if (!project) throw new Error("Missing published project in studio index: " + slug);
    return project;
  }

  const feature = published(index.feature);
  return (
    <section id="projects" className="pad" aria-labelledby="projects-heading">
      <div className="label marker" id="work">02 &nbsp; / &nbsp; Projects</div>
      <h2 id="projects-heading">{index.heading} <em>{index.accent}</em></h2>

      <article className="project-feature" aria-labelledby={feature.slug}>
        <OrbitStudy copy={index.orbit} />
        <div>
          <div className="label">{index.featureLabel}</div>
          <h3 id={feature.slug}>{feature.title}</h3>
          <p>{feature.summary}</p>
          <details>
            <summary>{index.featureDetails}</summary>
            <ProjectNotes project={feature} />
          </details>
        </div>
      </article>

      {index.groups.map(group => (
        <div className="project-group" key={group.title}>
          <div>
            <h3>{group.title}</h3>
            <p>{group.intro}</p>
          </div>
          <div>
            {group.slugs.map(slug => {
              const project = published(slug);
              return (
                <details key={slug} id={slug}>
                  <summary>{project.title}</summary>
                  <p>{project.summary}</p>
                  <ProjectNotes project={project} />
                </details>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}
