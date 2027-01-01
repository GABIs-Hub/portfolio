import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { Glimpse, Project } from "@/lib/site";

function GlimpseView({ glimpse }: { glimpse: Glimpse }) {
  if (glimpse.kind === "fact") {
    return (
      <div className="glimpse" data-kind="fact">
        <strong>{glimpse.value}</strong>
        <span>{glimpse.label}</span>
      </div>
    );
  }

  // Decorative: it is cropped on purpose, and the case study has the described version.
  return (
    <div className="glimpse" data-kind="image" data-tall={glimpse.height > glimpse.width ? "" : undefined}>
      <Image src={glimpse.src} alt="" width={glimpse.width} height={glimpse.height} sizes="(max-width: 960px) 92vw, 560px" />
    </div>
  );
}

/** A homepage entry that asks the question its case study answers. The whole entry is one link. */
export function ProjectTeaser({ project }: { project: Project }) {
  if (!project.featured) return null;
  const { question, glimpse } = project.featured;

  return (
    <article id={project.slug} data-reveal>
      <Link className="teaser" href={`/work/${project.slug}`}>
        <div className="teaser-copy">
          <p className="teaser-project">
            <strong>{project.title}</strong>
            <span>{project.category}</span>
          </p>
          <h3>{question}</h3>
          <span className="teaser-cta">
            {project.media?.video ? "Watch how it works" : "See the answer"}
            <ArrowRight size={18} aria-hidden="true" />
          </span>
        </div>
        <GlimpseView glimpse={glimpse} />
      </Link>
    </article>
  );
}
