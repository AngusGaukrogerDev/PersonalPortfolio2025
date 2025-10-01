export default function Experience() {
  const experiences = [
    {
      id: "exp-senior-dev",
      title: "Senior Software Developer",
      company: "Tech Company",
      period: "2023 - Present",
      description: "Leading development of modern web applications using React, Next.js, and TypeScript. Mentoring junior developers and implementing best practices across the team.",
      technologies: ["React", "Next.js", "TypeScript", "Node.js"]
    },
    {
      id: "exp-software-dev",
      title: "Software Developer",
      company: "Startup Inc",
      period: "2021 - 2023",
      description: "Built and maintained full-stack applications, collaborating with cross-functional teams to deliver high-quality software solutions.",
      technologies: ["JavaScript", "React", "Python", "PostgreSQL"]
    },
    {
      id: "exp-junior-dev",
      title: "Junior Developer",
      company: "Digital Agency",
      period: "2019 - 2021",
      description: "Developed responsive web applications and learned foundational software engineering principles while working on diverse client projects.",
      technologies: ["HTML", "CSS", "JavaScript", "Vue.js"]
    }
  ];

  return (
    <section id="experience" className="min-h-screen w-full flex items-center justify-center bg-background py-16">
      <div className="px-8 sm:px-12 lg:px-28 max-w-6xl w-full">
        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold tracking-tight text-start mb-16">
          Experience
        </h2>
        <div className="space-y-12">
          {experiences.map((exp) => (
            <div 
              key={exp.id}
              className="bg-card rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-heading font-semibold text-foreground">
                    {exp.title}
                  </h3>
                  <p className="text-xl font-heading text-neon-blue mt-1">
                    {exp.company}
                  </p>
                </div>
                <p className="text-lg font-body text-foreground/70 mt-2 md:mt-0">
                  {exp.period}
                </p>
              </div>
              <p className="text-lg font-body leading-relaxed mb-4 text-foreground/90">
                {exp.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span 
                    key={`${exp.id}-${tech}`}
                    className="px-3 py-1 bg-mauve/20 text-foreground rounded-full text-sm font-heading font-medium"
                  >
                    {tech}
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

