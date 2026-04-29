"use client";

import { ArrowUpRight, ChevronDown, ExternalLink, Github } from "lucide-react";
import { useState } from "react";

type ProjectLink = {
  label: string;
  href: string;
  icon: typeof Github;
  variant: "primary" | "secondary";
};

type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  status: { label: string; tone: "live" | "archived" };
  technologies: string[];
  links: ProjectLink[];
};

export default function Projects() {
  const projects: Project[] = [
    {
      id: "easyflashcards",
      title: "Flashcard App",
      tagline: "Spaced repetition flashcards to help me learn German.",
      description:
        "A full-stack flashcards app I built end-to-end. The backend is a .NET 8 serverless API on AWS Lambda + DynamoDB, structured with Clean Architecture and CQRS, and tested across the Application, Domain, and Infrastructure layers. The frontend is a React + TypeScript SPA with TanStack Router and Query, secured with AWS Cognito.",
      status: { label: "Live", tone: "live" },
      technologies: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        ".NET 8",
        "AWS Lambda",
        "DynamoDB",
        "Cognito",
        "CQRS",
        "Clean Architecture",
      ],
      links: [
        {
          label: "Live site",
          href: "https://cards.angusgaukroger.com",
          icon: ExternalLink,
          variant: "primary",
        },
        {
          label: "Frontend",
          href: "https://github.com/AngusGaukrogerDev/Flashcard.WebUI",
          icon: Github,
          variant: "secondary",
        },
        {
          label: "Backend",
          href: "https://github.com/AngusGaukrogerDev/Flashcard.Lambda",
          icon: Github,
          variant: "secondary",
        },
      ],
    },
    {
      id: "dirti",
      title: "Dirti",
      tagline: "Contributing engineer on an early-stage product.",
      description:
        "Contributed to dirti.co as part of the engineering team during its early development. No longer actively involved, but still proud of the work that shipped while I was there.",
      status: { label: "Past contribution", tone: "archived" },
      technologies: [],
      links: [
        {
          label: "Visit dirti.co",
          href: "https://dirti.co",
          icon: ExternalLink,
          variant: "primary",
        },
      ],
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen w-full flex items-center justify-center bg-background py-16"
    >
      <div className="px-8 sm:px-12 lg:px-28 max-w-6xl w-full">
        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold tracking-tight text-start mb-4">
          Projects
        </h2>
        <p className="text-lg sm:text-xl font-body text-foreground/70 mb-12 max-w-2xl">
          A few of the things I've built and shipped outside of work.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <ProjectCard project={projects[0]} colSpan="lg:col-span-8" featured />
          <ProjectCard project={projects[1]} colSpan="lg:col-span-4" />

          {/* GitHub CTA */}
          <a
            href="https://github.com/AngusGaukrogerDev"
            target="_blank"
            rel="noopener noreferrer"
            className="lg:col-span-12 group bg-white rounded-2xl border border-foreground/10 shadow-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-foreground/20"
          >
            <div className="h-1.5 w-full bg-mauve" />
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-mauve/10 text-mauve shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <Github className="w-7 h-7" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-xl sm:text-2xl font-heading font-semibold text-foreground">
                  More on GitHub
                </h3>
                <p className="mt-1 font-body text-foreground/70">
                  Browse the rest of my repos, experiments, and contributions.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 px-5 py-3 bg-neon-blue text-white rounded-full font-heading font-semibold transition-all duration-200 group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-neon-blue/40 self-start sm:self-auto whitespace-nowrap">
                @AngusGaukrogerDev
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  colSpan,
  featured = false,
}: {
  project: Project;
  colSpan: string;
  featured?: boolean;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const detailsId = `${project.id}-details`;

  return (
    <article
      className={`${colSpan} group bg-white rounded-2xl border border-foreground/10 shadow-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-foreground/20`}
    >
      <div className="h-1.5 w-full bg-mauve" />
      <div className="p-6 sm:p-8 h-full flex flex-col">
        <div className="flex items-start justify-between gap-4 mb-3 flex-wrap">
          <div className="min-w-0">
            <h3
              className={`font-heading font-semibold text-foreground ${
                featured ? "text-2xl sm:text-3xl" : "text-2xl"
              }`}
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm sm:text-base font-body text-foreground/60">
              {project.tagline}
            </p>
          </div>
          <StatusPill label={project.status.label} tone={project.status.tone} />
        </div>

        {/* Mobile-only collapse toggle */}
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          aria-controls={detailsId}
          className="lg:hidden mt-2 inline-flex items-center justify-between gap-2 w-full px-4 py-2.5 rounded-lg bg-foreground/5 border border-foreground/10 text-sm font-heading font-semibold text-foreground hover:bg-foreground/10 transition-colors"
        >
          <span>{isExpanded ? "Show less" : "Read more"}</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-300 ${
              isExpanded ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {/* Collapsible details — uses grid-rows trick for smooth height animation.
            Always fully open on lg: via lg:grid-rows-[1fr]. */}
        <div
          id={detailsId}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out lg:grid-rows-[1fr] lg:opacity-100 ${
            isExpanded
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden min-h-0">
            <p className="font-body text-foreground/80 leading-relaxed pt-4 lg:pt-4">
              {project.description}
            </p>

            {project.technologies.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center px-3 py-1 rounded-full bg-foreground/5 border border-foreground/10 text-sm font-body text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-auto pt-6 flex flex-wrap items-center gap-3">
          {project.links.map((link) => (
            <ProjectLinkButton key={link.href} link={link} />
          ))}
        </div>
      </div>
    </article>
  );
}

function StatusPill({
  label,
  tone,
}: {
  label: string;
  tone: "live" | "archived";
}) {
  const isLive = tone === "live";
  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-heading font-semibold uppercase tracking-wider whitespace-nowrap ${
        isLive
          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
          : "bg-foreground/5 text-foreground/60 border border-foreground/10"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isLive ? "bg-emerald-500 animate-pulse" : "bg-foreground/40"
        }`}
        aria-hidden="true"
      />
      {label}
    </span>
  );
}

function ProjectLinkButton({ link }: { link: ProjectLink }) {
  const Icon = link.icon;
  const baseClasses =
    "inline-flex items-center gap-2 px-4 py-2 rounded-full font-heading font-semibold text-sm transition-all duration-200 hover:scale-105";

  const variantClasses =
    link.variant === "primary"
      ? "bg-neon-blue text-white hover:shadow-lg hover:shadow-neon-blue/40"
      : "bg-foreground/5 text-foreground border border-foreground/10 hover:bg-foreground/10";

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseClasses} ${variantClasses}`}
    >
      <Icon className="w-4 h-4" aria-hidden="true" />
      {link.label}
    </a>
  );
}
