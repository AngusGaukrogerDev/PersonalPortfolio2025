export default function Technologies() {
  const techCategories = [
    {
      id: "frontend",
      category: "Frontend Development",
      technologies: [
        { name: "React", level: "Advanced" },
        { name: "Next.js", level: "Advanced" },
        { name: "Tailwind CSS", level: "Advanced" },
        { name: "Blazor", level: "Advanced" },
        { name: "Vue.js", level: "Intermediate" },
        { name: "Nuxt.js", level: "Intermediate" },
      ],
    },
    {
      id: "backend",
      category: "Backend Development",
      technologies: [
        { name: ".NET (C#)", level: "Advanced" },
        { name: "Node.js", level: "Advanced" },
        { name: "PostgreSQL", level: "Intermediate" },
        { name: "SQL Server", level: "Intermediate" },
        { name: "Elasticsearch", level: "Intermediate" },
      ],
    },
    {
      id: "tools",
      category: "Other Tools & DevOps",
      technologies: [
        { name: "AWS Lambda", level: "Advanced" },
        { name: "DynamoDB", level: "Advanced" },
        { name: "API Gateway", level: "Advanced" },
        { name: "Azure", level: "Advanced" },
        { name: "CI/CD", level: "Advanced" },
        { name: "Messaging", level: "Intermediate" },
        { name: "XUnit", level: "Intermediate" },
        { name: "Vitest", level: "Intermediate" },
        { name: "Storybook", level: "Intermediate" },
      ],
    },
  ];

  return (
    <section
      id="technologies"
      className="min-h-screen w-full flex items-center justify-center bg-background py-16"
    >
      <div className="px-8 sm:px-12 lg:px-28 max-w-6xl w-full">
        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold tracking-tight text-start mb-16">
          Technologies
        </h2>
        <div className="bg-white rounded-2xl border border-foreground/10 shadow-sm overflow-hidden">
          <div className="h-1.5 w-full bg-mauve" />
          {techCategories.map((category, idx) => (
            <div
              key={category.id}
              className={`p-6 sm:p-8 ${idx === 0 ? "" : "border-t border-foreground/10"}`}
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-mauve shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="text-2xl font-heading font-semibold text-foreground break-words">
                    {category.category}
                  </h3>
                </div>
                <p className="text-sm font-body text-foreground/60">
                  {category.technologies.length} technologies
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {category.technologies.map((tech) => (
                  <span
                    key={`${category.id}-${tech.name}`}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-foreground/5 border border-foreground/10"
                  >
                    <span className="text-sm sm:text-base font-body text-foreground">
                      {tech.name}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
