import Image from "next/image";

export type ExperienceItem = {
  id: string;
  title: string;
  company: string;
  period: string;
  location?: string;
  companyUrl?: string;
  logoSrc?: string;
  logoAlt?: string;
  logoClassName?: string;
  descriptionLines: string[];
  technologies: string[];
};

export default function ExperienceCard({
  experience,
  side,
  index,
}: {
  experience: ExperienceItem;
  side: "left" | "right";
  index: number;
}) {
  const justifyClass = side === "left" ? "lg:justify-start" : "lg:justify-end";
  const allLines = experience.descriptionLines;

  const nudgeClass =
    side === "left"
      ? index % 3 === 0
        ? "lg:ml-4"
        : index % 3 === 1
          ? "lg:ml-10"
          : "lg:ml-6"
      : index % 3 === 0
        ? "lg:mr-4"
        : index % 3 === 1
          ? "lg:mr-10"
          : "lg:mr-6";

  return (
    <div className={`flex ${justifyClass}`}>
      <article
        className={`group w-full lg:w-2/3 ${nudgeClass} rounded-3xl border border-foreground/10 bg-white shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden`}
      >
        <div className="h-1.5 w-full bg-mauve" />

        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-[auto,1fr] gap-5 sm:gap-6 items-start min-w-0">
            <div className="shrink-0">
              <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-2xl bg-white border border-foreground/10 flex items-center justify-center overflow-hidden shadow-[0_1px_0_rgba(0,0,0,0.04)]">
                {experience.logoSrc ? (
                  <Image
                    src={experience.logoSrc}
                    alt={experience.logoAlt ?? `${experience.company} logo`}
                    width={96}
                    height={96}
                    className={`w-full h-full object-contain ${experience.logoClassName ?? "p-2"}`}
                    loading="lazy"
                    unoptimized
                  />
                ) : (
                  <span className="text-xs font-heading font-semibold text-foreground/60">
                    Logo
                  </span>
                )}
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <div className="min-w-0">
                <h3 className="text-2xl sm:text-3xl font-heading font-semibold text-foreground leading-tight break-words">
                  {experience.title}
                </h3>

                <div className="mt-2 flex flex-wrap justify-start gap-2">
                  {experience.companyUrl ? (
                    <a
                      href={experience.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="max-w-full inline-flex items-center gap-2 px-3 py-1 bg-foreground/5 font-heading font-semibold text-foreground rounded-full border border-foreground/10 hover:border-foreground/20 transition-colors leading-none"
                    >
                      <span className="truncate">{experience.company}</span>
                      <span className="text-foreground/60" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  ) : (
                    <span className="max-w-full inline-block px-3 py-1 bg-foreground/5 font-heading font-semibold text-foreground rounded-full border border-foreground/10 leading-none">
                      <span className="block truncate">
                        {experience.company}
                      </span>
                    </span>
                  )}
                </div>

                <div className="mt-4 text-sm sm:text-base font-body text-foreground/70">
                  <p className="whitespace-nowrap">{experience.period}</p>
                  {experience.location ? (
                    <p className="break-words">{experience.location}</p>
                  ) : null}
                </div>
              </div>

              {/* Desktop: full content */}
              <div className="hidden lg:block mt-6">
                <ul className="text-base sm:text-lg font-body leading-relaxed text-foreground/90 space-y-2 min-w-0">
                  {experience.descriptionLines.map((line, i) => (
                    <li
                      key={`${experience.id}-desc-${i}`}
                      className="flex gap-2"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mauve"
                        aria-hidden="true"
                      />
                      <span className="min-w-0 break-words">{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {experience.technologies.map((tech) => (
                    <span
                      key={`${experience.id}-${tech}`}
                      className="max-w-full px-3 py-1 bg-foreground/5 text-foreground rounded-full text-sm font-heading font-medium border border-foreground/10"
                    >
                      <span className="block truncate">{tech}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Mobile/tablet: compact + show more */}
              <div className="lg:hidden mt-5">
                <details className="mt-4 group/details">
                  <summary className="cursor-pointer select-none text-sm font-heading font-semibold text-foreground/80 hover:text-foreground list-none inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground/5 px-4 py-2">
                    <span className="group-open/details:hidden">Show more</span>
                    <span className="hidden group-open/details:inline">
                      Show less
                    </span>
                    <span
                      className="transition-transform group-open/details:rotate-180"
                      aria-hidden="true"
                    >
                      ▼
                    </span>
                  </summary>

                  <div className="mt-4 space-y-4">
                    {allLines.length > 0 && (
                      <ul className="text-base font-body leading-relaxed text-foreground/90 space-y-2 min-w-0">
                        {allLines.map((line, i) => (
                          <li
                            key={`${experience.id}-desc-${i}`}
                            className="flex gap-2"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mauve"
                              aria-hidden="true"
                            />
                            <span className="min-w-0 break-words">{line}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((tech) => (
                        <span
                          key={`${experience.id}-${tech}`}
                          className="max-w-full px-3 py-1 bg-foreground/5 text-foreground rounded-full text-sm font-heading font-medium border border-foreground/10"
                        >
                          <span className="block truncate">{tech}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
