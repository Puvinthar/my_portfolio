import { TransitionLink } from "@/components/layout/transition-link";
import { MaskReveal } from "@/components/motion/mask-reveal";
import { ContactCurtain } from "@/components/sections/contact-curtain";
import { CopyEmail } from "@/components/sections/copy-email";
import { MagneticButton } from "@/components/sections/magnetic-button";
import { getProfile, getSettings } from "@/lib/content/load";
import { sectionLabel } from "@/lib/site";

export function Contact() {
  const profile = getProfile();
  const settings = getSettings();
  const socialLinks = [
    { label: "GitHub", href: profile.links.github },
    { label: "LinkedIn", href: profile.links.linkedin },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      tabIndex={-1}
      className="relative z-0 outline-none"
    >
      <ContactCurtain className="flex min-h-svh flex-col">
        <div className="container-site flex flex-1 flex-col justify-center gap-12 pt-32 pb-16">
          <p className="label-mono">{sectionLabel("contact")}</p>
          <MaskReveal split="words" trigger="section" start="top 40%">
            <h2 id="contact-heading" className="font-display text-hero font-semibold text-fg">
              {profile.contact.heading}
            </h2>
          </MaskReveal>
          <p className="max-w-[62ch] text-body text-fg-muted">{profile.contact.subline}</p>
          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton href={`mailto:${profile.email}`} className="bg-accent text-bg">
              {profile.email}
            </MagneticButton>
            <CopyEmail email={profile.email} />
          </div>
          <ul className="flex flex-wrap gap-8">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} rel="me" className="label-mono hover:text-fg">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="container-site">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border py-8">
            <p className="label-mono">
              © {settings.copyrightYear} {profile.name}
            </p>
            <TransitionLink href="/#top" className="label-mono hover:text-fg">
              Back to top
            </TransitionLink>
          </div>
        </div>
      </ContactCurtain>
    </section>
  );
}
