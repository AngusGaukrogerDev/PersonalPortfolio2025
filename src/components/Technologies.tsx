export default function Technologies() {
  const techCategories = [
    {
      id: "frontend",
      category: "Frontend Development",
      technologies: [
        { name: "React", level: "Expert" },
        { name: "Next.js", level: "Expert" },
        { name: "TypeScript", level: "Advanced" },
        { name: "Tailwind CSS", level: "Expert" },
        { name: "Vue.js", level: "Intermediate" }
      ]
    },
    {
      id: "backend",
      category: "Backend Development",
      technologies: [
        { name: "Node.js", level: "Advanced" },
        { name: "Python", level: "Advanced" },
        { name: "PostgreSQL", level: "Advanced" },
        { name: "MongoDB", level: "Intermediate" },
        { name: "REST APIs", level: "Expert" }
      ]
    },
    {
      id: "tools",
      category: "Tools & DevOps",
      technologies: [
        { name: "Git", level: "Expert" },
        { name: "Docker", level: "Advanced" },
        { name: "AWS", level: "Intermediate" },
        { name: "CI/CD", level: "Advanced" },
        { name: "Linux", level: "Advanced" }
      ]
    }
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Expert":
        return "bg-neon-blue text-white";
      case "Advanced":
        return "bg-mauve text-night";
      case "Intermediate":
        return "bg-bone text-night";
      default:
        return "bg-bone text-night";
    }
  };

  return (
    <section id="technologies" className="min-h-screen w-full flex items-center justify-center bg-background py-16">
      <div className="px-8 sm:px-12 lg:px-28 max-w-6xl w-full">
        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold tracking-tight text-start mb-16">
          Technologies
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {techCategories.map((category) => (
            <div 
              key={category.id}
              className="bg-background rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <h3 className="text-2xl font-heading font-semibold mb-6 text-neon-blue">
                {category.category}
              </h3>
              <div className="space-y-3">
                {category.technologies.map((tech) => (
                  <div 
                    key={`${category.id}-${tech.name}`}
                    className="flex items-center justify-between"
                  >
                    <span className="text-lg font-body text-foreground">
                      {tech.name}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-heading font-semibold ${getLevelColor(tech.level)}`}>
                      {tech.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

