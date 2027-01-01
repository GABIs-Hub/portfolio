import { ArrowRight, ArrowUpRight, Download, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ProjectTeaser } from "@/components/project-teaser";
import { SectionHeading } from "@/components/section-heading";
import { SectionProgress } from "@/components/section-progress";
import { SiteHeader } from "@/components/site-header";
import { ExternalActionLink } from "@/components/external-action-link";
import {
  contactLinks,
  cv,
  emailHref,
  experience,
  featuredProjects,
  heroFacts,
  learning,
  otherProjects,
  projects,
  siteConfig,
  skillGroups,
  socials,
} from "@/lib/site";

const heroProject = projects.find((project) => project.slug === "bizledger");

/** Renders the portfolio homepage and its primary content sections. */
export default function Home() {
  const year = new Date().getFullYear();

  return (
    <div className="page-shell">
      <SiteHeader />
      <SectionProgress />

      <main id="main">
        <section id="top" className="section hero" aria-labelledby="hero-title">
          <div className="wrap">
            <div className="hero-grid">
              <div>
                <p className="hero-intro" data-enter="0">
                  <span className="status-dot" aria-hidden="true" />
                  Open to junior mobile, frontend and full-stack roles
                </p>

                <h1 id="hero-title" data-enter="1">
                  <span className="hero-name">{siteConfig.name}</span>
                  <span className="hero-role">{siteConfig.role}</span>
                </h1>

                <p className="hero-lede" data-enter="3">
                  I&apos;m Gabi, a software engineering student. I build Flutter apps for small
                  businesses, and the web systems that go with them.
                </p>

                <div className="hero-actions" data-enter="5">
                  <a className="button button-primary" href="#work">
                    See my work <ArrowRight size={16} aria-hidden="true" />
                  </a>
                  <ExternalActionLink
                    className="button button-secondary"
                    href={cv.href}
                    download={cv.fileName}
                    type="application/pdf"
                    pendingLabel="Preparing…"
                  >
                    {cv.label} <Download size={16} aria-hidden="true" />
                  </ExternalActionLink>
                  <a className="text-link hero-email" href={emailHref}>
                    Email me <Mail size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>

              {heroProject ? (
                <Link className="hero-media" href={`/work/${heroProject.slug}`} data-enter="4" aria-label="BizLedger case study">
                  {heroProject.media?.images.slice(0, 2).map((image) => (
                    <Image key={image.src} src={image.src} alt="" width={720} height={1520} sizes="(max-width: 600px) 42vw, 240px" loading="eager" />
                  ))}
                </Link>
              ) : null}
            </div>

            <dl className="hero-facts" data-enter="6">
              {heroFacts.map((fact) => (
                <div className="hero-fact" key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="work" className="section" aria-labelledby="work-title">
          <div className="wrap">
            <SectionHeading
              id="work-title"
              eyebrow="Selected work"
              title="Four problems worth opening."
            />

            <div className="case-list">
              {featuredProjects.map((project) => (
                <ProjectTeaser project={project} key={project.slug} />
              ))}
            </div>

            <h3 className="subheading more-work-title">More projects</h3>
            <ul className="more-work">
              {otherProjects.map((project) => (
                <li key={project.slug}>
                  <Link href={`/work/${project.slug}`}>
                    <strong>{project.title}</strong>
                    <span>{project.summary}</span>
                    <span className="status" data-status={project.status}>
                      {project.status}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="section" aria-labelledby="about-title">
          <div className="wrap">
            <SectionHeading
              id="about-title"
              eyebrow="About"
              title="I like software that has to be right."
            />

            <div className="about-grid">
              <div className="about-copy" data-reveal>
                <p className="about-lead">
                  I&apos;m David, Gabi to most people. I study software engineering at Dominion
                  University, Ibadan, and build for clients alongside it.
                </p>
                <p>
                  Most of my work handles someone&apos;s money or stock, so I care about the parts
                  nobody sees: transactions that can&apos;t half-finish, records that can&apos;t be
                  quietly erased, and tests that run on every change.
                </p>
                <p>
                  Mobile is where I spend most of my time, in Flutter first and Kotlin when a
                  feature needs native Android. I&apos;m now learning Swift and SwiftUI to build for
                  iOS properly.
                </p>
              </div>

              <div data-reveal>
                <h3 className="subheading">Experience</h3>
                <ol className="timeline">
                  {experience.map((item) => (
                    <li className="timeline-item" key={`${item.role}-${item.period}`}>
                      <span className="timeline-period">{item.period}</span>
                      <div>
                        <h4>{item.role}</h4>
                        <p className="timeline-org">{item.organization}</p>
                        <ul>
                          {item.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section" aria-labelledby="skills-title">
          <div className="wrap">
            <SectionHeading
              id="skills-title"
              eyebrow="Skills"
              title="Mobile first, web alongside."
                          />

            <div className="skills-grid" data-reveal>
              {skillGroups.map((group) => (
                <div
                  className="skill-group"
                  key={group.title}
                  data-primary={group.primary ? "" : undefined}
                >
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <p className="learning-note" data-reveal>
              <strong>Currently learning:</strong> {learning.join(", ")}.
            </p>
          </div>
        </section>

        <section id="contact" className="section" aria-labelledby="contact-title">
          <div className="wrap contact-panel">
            <div data-reveal>
              <p className="eyebrow">Contact</p>
              <h2 id="contact-title">Hiring, or have something to build?</h2>
              <p className="contact-copy">
                Email is the quickest way to reach me. Tell me what you&apos;re building, or the role
                you&apos;re hiring for, and I&apos;ll get back to you.
              </p>
              <div className="contact-actions">
                <ExternalActionLink className="button button-primary" href={emailHref}>
                  Email me <Mail size={16} aria-hidden="true" />
                </ExternalActionLink>
                <ExternalActionLink
                  className="button button-secondary"
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </ExternalActionLink>
              </div>
            </div>

            <ul className="contact-list" aria-label="Contact details" data-reveal>
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <ExternalActionLink
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noreferrer" : undefined}
                    download={link.download}
                    pendingLabel={link.download ? "Preparing…" : "Opening…"}
                  >
                    <span>{link.label}</span>
                    <span>{link.value}</span>
                  </ExternalActionLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <p>
            &copy; {year} {siteConfig.name}. {siteConfig.siteName}.
          </p>
          <nav className="footer-links" aria-label="Social links">
            {socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                {social.label}
              </a>
            ))}
          </nav>
          <a className="footer-top" href="#top">
            Back to top
          </a>
        </div>
      </footer>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                "@id": `${siteConfig.url}/#website`,
                url: siteConfig.url,
                name: siteConfig.siteName,
                description: siteConfig.description,
                inLanguage: "en",
              },
              {
                "@type": "WebPage",
                "@id": `${siteConfig.url}/#webpage`,
                url: siteConfig.url,
                name: siteConfig.title,
                description: siteConfig.description,
                isPartOf: { "@id": `${siteConfig.url}/#website` },
                about: { "@id": `${siteConfig.url}/#person` },
                inLanguage: "en",
              },
            ],
          }),
        }}
      />
    </div>
  );
}
