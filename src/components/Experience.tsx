'use client';

import { useState } from 'react';

export default function Experience() {
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setExpandedCards(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const experiences = [
    {
      id: "exp-software-engineer-true",
      title: "Software Engineer",
      company: "True Group",
      period: "08/2024 - Present",
      description: "• Lead innovation of new Frontend systems to improve user experience, application accessibility and security.<br />• Construct clean, functional user interfaces for new features with tests and accessibility considerations while resolving UI bugs.<br />• Create efficient minimal APIs following secure design practices.<br />• Actively contribute to complex backend systems with multiple microservices.<br />• Implemented complex messaging systems using sagas to migrate large quantities of data asynchronously.<br />• Comfortable working in a CI/CD environment, deploying changes directly to production while using feature management to control releases.",
      technologies: [".NET (C#)", "Blazor", "React", "Vite", "Vitest", "Storybook", "SQL Server", "Req n Roll", "Specflow", "Mass Transit", "Azure", "Docker", "Garden", "Git"]
    },
    {
      id: "exp-founder-pitahaya",
      title: "Founder/Software Developer",
      company: "Pitahaya Labs Ltd",
      period: "03/2024 - Present",
      description: "• Founded a Software Development company to offer Business to Business Software Contracting Services.<br />• Worked with clients from the UK, Canada and the United States to assist with Full-Stack Development.<br />• Learned new skills related to Sales and Marketing while building a business from the ground up.",
      technologies: ["Next.js", "React.js", "Nuxt.js", "Vue.js", "Node.js", "Tailwind CSS", "Wordpress", ".NET"]
    },
    {
      id: "exp-backend-oasis",
      title: "Backend Software Developer",
      company: "Oasis Group Ltd",
      period: "04/2023 - 03/2024",
      description: "• Worked in an Agile environment, developing REST API's for an online file storage platform.<br />• Created .NET Microservices using C# using Domain Driven Development.<br />• Picked up Frontend tickets to assist with development.",
      technologies: [".NET (C#)", "XUnit", "PostgreSQL", "Elasticsearch", "Minio", "Docker", "React.js", "Redux", "SASS", "Git", "Azure"]
    },
    {
      id: "exp-junior-loop",
      title: "Junior Software Engineer",
      company: "Loop Technology Ltd",
      period: "09/2021 - 03/2023",
      description: "• Developed software solutions using .NET and Blazor technologies.<br />• Gained experience in full-stack development and worked on various client projects.",
      technologies: [".NET (C#)", "Blazor", "JQuery", "Bootstrap CSS", "C", "C++", "Python", "Git"]
    },
    {
      id: "exp-intern-loop",
      title: "Software Engineering Intern",
      company: "Loop Technology Ltd",
      period: "07/2019 - 09/2019",
      description: "• Gained foundational experience in software development, working on various projects and learning industry best practices.",
      technologies: [".NET (C#)", "Blazor", "JQuery", "Bootstrap CSS", "C", "C++", "Python", "Git"]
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
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-heading font-semibold text-foreground">
                    {exp.title}
                  </h3>
                  <p className="text-xl font-heading mt-4">
                    {exp.company === "True Group" ? (
                      <a 
                        href="https://true.tech" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-block px-3 py-1 bg-mauve/80 font-heading font-semibold text-foreground rounded-full  transition-colors"
                      >
                        {exp.company}
                      </a>
                    ) : exp.company === "Pitahaya Labs Ltd" ? (
                      <a 
                        href="https://pitahayalabs.com" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-block px-3 py-1 bg-mauve/80 font-heading font-semibold text-foreground rounded-full  transition-colors"
                      >
                        {exp.company}
                      </a>
                    ) : exp.company === "Oasis Group Ltd" ? (
                      <a 
                        href="https://oasisgroup.com" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-block px-3 py-1 bg-mauve/80 font-heading font-semibold text-foreground rounded-full  transition-colors"
                      >
                        {exp.company}
                      </a>
                    ) : exp.company === "Loop Technology Ltd" ? (
                      <a 
                        href="https://looptechnology.com" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-block px-3 py-1 bg-mauve/80 font-heading font-semibold text-foreground rounded-full  transition-colors"
                      >
                        {exp.company}
                      </a>
                    ) : (
                      <span className="inline-block px-3 py-1 bg-mauve/80 font-heading font-semibold text-foreground rounded-full">
                        {exp.company}
                      </span>
                    )}
                  </p>
                </div>
                <p className="text-lg font-body text-foreground/70 mt-2 md:mt-0">
                  {exp.period}
                </p>
              </div>
              <div>
                <div 
                  className={`transition-all duration-300 ${
                    expandedCards[exp.id] 
                      ? 'block max-h-96 overflow-y-auto' 
                      : 'md:block hidden'
                  }`}
                >
                  <div className="text-lg font-body leading-relaxed text-foreground/90 mb-4">
                    {exp.description.includes('<br />') ? (
                      <div>
                        {exp.description.split('<br />').map((line, index) => (
                          <div key={`${exp.id}-${index}`} className="mb-1">
                            {line}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p>{exp.description}</p>
                    )}
                  </div>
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
                <button
                  type="button"
                  onClick={() => toggleCard(exp.id)}
                  className="md:hidden mt-2 text-sm font-heading font-medium text-foreground hover:text-foreground/80 transition-colors flex items-center gap-1"
                  aria-label={expandedCards[exp.id] ? "Show less" : "Show details"}
                >
                  {expandedCards[exp.id] ? (
                    <>
                      Show less
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <title>Collapse icon</title>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                      </svg>
                    </>
                  ) : (
                    <>
                      Show details
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <title>Expand icon</title>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

