/* eslint-disable @next/next/no-img-element -- onError handler needs <img>, Image component can't use onError pattern */

import { ArrowUpRight } from "reicon-react";
import type { Project } from "@/lib/projects";

/**
 * Project page (recto — the right page of the spread).
 * Presents the problem, solution, key features, and design consideration.
 * The brand plate is shown on the facing page on desktop and inline on mobile.
 */
export default function ProjectPage({
  project,
  folio,
}: Readonly<{
  project: Project;
  folio: string;
}>) {
  return (
    <div className="book-project">
      <div className="page-content">
        <span className="project-status">
          <span className={"project-status-dot" + ((project.status === "In development" || project.status === "Early development") ? " status-active" : "")} aria-hidden="true" />{" "}
          {project.status}
        </span>
        <h2
          id={`book-heading-${project.slug}`}
          className="book-page-title book-project-title"
          tabIndex={-1}
        >
          {project.name}
        </h2>
        <p className="project-subtitle">{project.subtitle}</p>
        {/* Mobile-only brand plate — hidden on wide screens, where the plate
            on the facing page shows instead. */}
        <div className="visual-frame project-mobile-shot">
          <picture>
            <source
              srcSet={project.image.replace(/\.png$/, ".webp")}
              type="image/webp"
            />
            <img
              src={project.image}
              alt={project.imageAlt}
              width={1200}
              height={1600}
              loading="lazy"
              decoding="async"
              onError={(e) => {
                const img = e.currentTarget;
                img.style.display = "none";
                const placeholder = img
                  .closest(".visual-frame")
                  ?.querySelector<HTMLElement>(".placeholder-text");
                if (placeholder) placeholder.style.display = "block";
              }}
            />
          </picture>
          <span className="placeholder-text" style={{ display: "none" }}>
            [ {project.name} Brand Card ]
          </span>
        </div>
        <div className="project-copy">
          <h3 className="project-section-title">The problem</h3>
          <p>{project.problem}</p>
          <h3 className="project-section-title">The solution</h3>
          <p>{project.description}</p>
          <h3 className="project-section-title">Key features</h3>
          <ul className="project-highlights">
            {project.highlights.map((feature) => (
              <li key={feature} className="project-highlight">{feature}</li>
            ))}
          </ul>
          <div className="project-lesson">
            <h3 className="project-section-title">Design consideration</h3>
            <p>{project.lesson}</p>
          </div>
          <h3 className="project-section-title">Built with</h3>
          <p className="project-tools">{project.tools}</p>
        </div>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link"
          aria-label={`${project.linkLabel}${project.slug === "ledjer" ? " of Ledjer" : ""}, opens in a new tab`}
        >
          {project.linkLabel} <ArrowUpRight size={16} weight="Outline" />
        </a>

      </div>
      <span className="folio" aria-hidden="true">
        {folio}
      </span>
    </div>
  );
}
