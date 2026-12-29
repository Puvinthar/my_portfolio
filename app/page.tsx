import Image from "next/image";
import { PortfolioChat } from "@/components/chat/portfolio-chat";
import { SiteHeader } from "@/components/layout/site-header";
import { CopyEmail } from "@/components/sections/copy-email";
import { Projects } from "@/components/sections/projects";
import { InterestDemo } from "@/components/studio/interest-demo";
import { StudioMotion } from "@/components/studio/studio-motion";
import { getProfile, getSettings, getStudio } from "@/lib/content/load";
import type { Interest } from "@/lib/content/schemas";

function number(value: number) {
  return String(value).padStart(2, "0");
}

function ReadingLinks({ topic }: { topic: Pick<Interest, "reading" | "guide" | "paper"> }) {
  return (
    <div className="study-sources">
      <p>{topic.reading}</p>
      <a href={topic.guide.url}><span>Guide</span>{topic.guide.title} ↗</a>
      <a href={topic.paper.url}><span>Paper</span>{topic.paper.title} ↗</a>
    </div>
  );
}

function Notes({ label, paragraphs }: {
  label: string;
  paragraphs: string[];
}) {
  return (
    <details>
      <summary>{label}</summary>
      {paragraphs.map(line => <p className="whitespace-pre-line" key={line}>{line}</p>)}
    </details>
  );
}

export default function HomePage() {
  const studio = getStudio();
  const { name, location, email, links } = getProfile();
  const [first, last] = name.split(" ");
  const current = studio.jobs[0];
  const total = number(studio.skills.length);
  const { interests } = studio;
  const chatReady = process.env.NEXT_PUBLIC_CHAT_URL
    ? Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY)
    : process.env.NODE_ENV === "development" || process.env.CHAT_LOCAL === "true";

  return (
    <>
      <a className="skip" href="#about">Skip to About</a>
      <SiteHeader name={name} />
      <main>
        <div id="home">
          <div className="stage">
            <div className="hero" aria-hidden="true">
              <div className="light" />
              <div id="dust" />
            </div>
            <div className="intro">
              <div className="loc label"><i /> {location} <span id="clock" /></div>
              <h1>{first}<br /><em>{last}</em></h1>
              <div className="role">{current.role} at <b>{current.company}</b></div>
              <p>{studio.intro}</p>
              <a href="#projects" className="cta">View projects <span>↓</span></a>
            </div>
            <aside className="bottom">
              <span className="label"><i />Scroll to explore</span>
              <span className="label">13°05′ N &nbsp; 80°16′ E</span>
            </aside>
            <div className="deskShot" aria-hidden="true">
              <div className="glass">
                <div className="display">
                  <div className="terminal">
                    <small>{name.toUpperCase()}</small>
                    <b>About <em>me</em></b>
                    <i />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section id="about" className="pad split">
          <figure>
            <Image src="/studio/portrait.webp" alt="Illustration of Puvinthar looking out across Chennai"
              width={1086} height={1448} unoptimized />
          </figure>
          <div>
            <div className="label marker">01 &nbsp; / &nbsp; About</div>
            <h2>Why I <em>build</em></h2>
            {studio.about.map(line => <p key={line}>{line}</p>)}
            {studio.credentials.map(item => <Notes key={item.label} {...item} />)}
          </div>
        </section>

        <Projects />

        <section id="experience" className="pad">
          <div className="label marker">03 &nbsp; / &nbsp; Experience</div>
          <div className="split timeline">
            <div className="years">
              <div id="year" aria-hidden="true">{current.year}</div>
              <h2>Work <em>history</em></h2>
            </div>
            <div>
              {studio.jobs.map(job => (
                <article data-year={job.year} key={job.company}>
                  <div className="label">{job.dates}</div>
                  <h3>{job.company}</h3>
                  <strong>{job.role}</strong>
                  {job.paragraphs.map(line => <p key={line}>{line}</p>)}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="pad">
          <div className="label marker">04 &nbsp; / &nbsp; Skills</div>
          <div className="workTitle">
            <h2>Tools I <em>use</em></h2>
          </div>
          <div className="gallery">
            <div className="model" aria-hidden="true">
              <div className="modelTop label">System view <span id="current">01 / {total}</span></div>
              <canvas />
              <div className="modelEnd">
                <span id="modelName">{studio.skills[0].visual}</span>
                <span className="axis">✧</span>
              </div>
            </div>
            <div className="items">
              {studio.skills.map((item, index) => (
                <article key={item.visual} data-visual={item.visual}>
                  <div className="label">{number(index + 1)} &nbsp; / &nbsp; {item.label}</div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  <div className="stack">{item.stack}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="lab" className="pad" aria-labelledby="interests-title">
          <div className="label marker">05 &nbsp; / &nbsp; Interests</div>
          <div className="study-intro">
            <h2 id="interests-title">What I’m <em>exploring</em></h2>
            <p>{interests.intro}</p>
          </div>
          {interests.research.map(topic => (
            <article key={topic.label} className="study">
              <div className="study-question">
                <div className="label">{topic.label}</div>
                <h3>{topic.question}</h3>
                <p>{topic.perspective}</p>
              </div>
              <ReadingLinks topic={topic} />
            </article>
          ))}
          <article aria-labelledby="electricity">
            <div className="study">
              <div>
                <div className="label">{interests.example.label}</div>
                <h3 id="electricity">{interests.example.question}</h3>
              </div>
              <p>{interests.example.intro}</p>
            </div>
            <div className="mt-10">
              {interests.topics.map((topic, index) => (
                <details key={topic.kind} open={index === 0}>
                  <summary>
                    <span className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
                      <span className="label">{number(index + 1)} / {topic.label}</span>
                      <span className="text-xl tracking-tight">{topic.question}</span>
                    </span>
                  </summary>
                  <div className="grid items-center gap-y-5 pt-3 pb-9 min-[900px]:grid-cols-2 min-[900px]:gap-x-[7vw]">
                    <p>{topic.perspective}</p>
                    <InterestDemo topic={topic} />
                    <ReadingLinks topic={topic} />
                  </div>
                </details>
              ))}
            </div>
          </article>
        </section>

        <footer id="contact" className="pad">
          <div className="label marker">06 &nbsp; / &nbsp; Contact</div>
          <h2>Let’s <em>talk.</em></h2>
          <p className="whitespace-pre-line">{studio.contact}</p>
          <div className="contactLinks">
            <a href={`mailto:${email}`}>{email} ↗</a>
            <CopyEmail email={email} />
          </div>
          <div className="foot">
            <span>© {getSettings().copyrightYear} {name}</span>
            <a href={links.github}>GitHub ↗</a>
            <a href={links.linkedin}>LinkedIn ↗</a>
            <a href="#home">Back to top ↑</a>
          </div>
        </footer>
      </main>
      <StudioMotion />
      {getSettings().chatEnabled && chatReady && <PortfolioChat firstName={first} copy={studio.chat} />}
    </>
  );
}
