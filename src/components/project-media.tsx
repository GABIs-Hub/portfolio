import Image from "next/image";

import type { Project, ProjectVideo } from "@/lib/site";

function DemoVideo({ video, kind }: { video: ProjectVideo; kind: "phone" | "browser" }) {
  return (
    <section className="demo" data-kind={kind} aria-labelledby="demo-title">
      {/* Nothing downloads until the visitor presses play. The recordings have no sound. */}
      <video
        controls
        muted
        playsInline
        preload="none"
        poster={video.poster}
        width={video.width}
        height={video.height}
        aria-labelledby="demo-title"
        aria-describedby="demo-points"
      >
        <source src={video.src} type="video/mp4" />
      </video>
      <div className="demo-copy">
        <h2 id="demo-title">{video.title}</h2>
        <p>{video.description}</p>
        <ol id="demo-points">
          {video.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Shows everything visual about a project: video, screenshots, process diagram and result. */
export function ProjectMedia({ project }: { project: Project }) {
  const { media, flow, result, title } = project;
  const phone = media?.kind === "phone";

  return (
    <>
      {media?.video ? <DemoVideo video={media.video} kind={media.kind} /> : null}

      {media ? (
        <div
          className="media"
          data-kind={media.kind}
          // A strip of phones scrolls sideways on small screens, so the keyboard must reach it.
          {...(phone ? { tabIndex: 0, role: "group", "aria-label": `${title} screenshots` } : {})}
        >
          {media.images.map((image) => (
            <figure key={image.src}>
              <Image
                src={image.src}
                alt={image.alt}
                width={phone ? 720 : 1600}
                height={phone ? 1520 : 1000}
                sizes={phone ? "220px" : "(max-width: 1120px) 92vw, 1000px"}
              />
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      ) : null}

      {result ? (
        <p className="result">
          <span>{result.label}</span>
          <strong>
            {result.before} <span aria-hidden="true">→</span>
            <span className="sr-only">to</span> <em>{result.after}</em>
          </strong>
        </p>
      ) : null}

      {flow ? (
        <figure className="flow">
          <figcaption>{flow.title}</figcaption>
          <ol>
            {flow.steps.map((step) => (
              <li key={step.label}>
                <strong>{step.label}</strong>
                <span>{step.detail}</span>
              </li>
            ))}
          </ol>
        </figure>
      ) : null}
    </>
  );
}
