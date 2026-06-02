import ExperienceCard, {
  type ExperienceItem,
} from "@/components/ExperienceCard";

export default function Experience() {
  const experiences: ExperienceItem[] = [
    {
      id: "exp-software-engineer-fenergo",
      title: "Software Engineer",
      company: "Fenergo",
      companyUrl: "https://www.fenergo.com",
      period: "03/2026 - Present",
      location: "Hybrid · Dublin, Ireland",
      logoSrc: "/logos/fenergo.svg",
      logoAlt: "Fenergo logo",
      descriptionLines: [
        "Migrated existing E2E test suite to improved Playwright test suite to provide cutting edge debugging experience for Developers across multiple Software Teams.",
        "Integrated complete improved data presentation feature to eliminate pager issues that broke parts of the product for clients completely.",
        "Redesigned complex UI based on changing UI/UX requirements to create a more accessible and performative experience for clients.",
      ],
      technologies: [
        ".NET (C#)",
        "AWS Lambda",
        "API Gateway",
        "DynamoDB",
        "React",
        "Material UI",
        "Jest",
        "Playwright",
      ],
    },
    {
      id: "exp-software-engineer-true",
      title: "Software Engineer",
      company: "True Group",
      companyUrl: "https://true.tech",
      period: "08/2024 - 02/2026",
      location: "Remote · Guildford, United Kingdom",
      logoSrc: "/logos/true.webp",
      logoAlt: "True Group logo",
      descriptionLines: [
        "Led innovation of new frontend systems to improve user experience, accessibility, and security.",
        "Built clean, functional UIs for new features with tests and accessibility considerations while resolving UI bugs.",
        "Created efficient minimal APIs following secure design practices.",
        "Contributed to complex backend systems with multiple microservices.",
        "Implemented messaging workflows using sagas to migrate large quantities of data asynchronously.",
        "Worked in a CI/CD environment, deploying changes to production while using feature management to control releases.",
      ],
      technologies: [
        ".NET (C#)",
        "Blazor",
        "React",
        "Vite",
        "Vitest",
        "Storybook",
        "SQL Server",
        "Req n Roll",
        "Specflow",
        "Mass Transit",
        "Azure",
        "Docker",
        "Garden",
        "Git",
      ],
    },
    {
      id: "exp-founder-pitahaya",
      title: "Founder/Software Engineer",
      company: "Pitahaya Labs Ltd",
      companyUrl: "https://pitahayalabs.com",
      period: "03/2024 - 02/2026",
      location: "Remote · Dorchester, United Kingdom",
      logoSrc: "/logos/Pitahaya.jpeg",
      logoAlt: "Pitahaya Labs logo",
      descriptionLines: [
        "Founded a software development company offering B2B software contracting services.",
        "Worked with clients across the UK, Canada, and the United States on full-stack development.",
        "Built sales and marketing skills while growing a business from the ground up.",
      ],
      technologies: [
        "Next.js",
        "React.js",
        "Nuxt.js",
        "Vue.js",
        "Node.js",
        "Tailwind CSS",
        "Wordpress",
        ".NET",
      ],
    },
    {
      id: "exp-backend-oasis",
      title: "Backend Software Engineer",
      company: "Oasis Group Ltd",
      companyUrl: "https://oasisgroup.com",
      period: "04/2023 - 03/2024",
      location: "Remote · Winchester, United Kingdom",
      logoSrc: "/logos/Oasis.jpeg",
      logoAlt: "Oasis Group logo",
      logoClassName: "p-0",
      descriptionLines: [
        "Worked in an Agile environment, developing REST APIs for an online file storage platform.",
        "Built .NET microservices in C# using Domain-Driven Design principles.",
        "Picked up frontend tickets to support delivery when needed.",
      ],
      technologies: [
        ".NET (C#)",
        "XUnit",
        "PostgreSQL",
        "Elasticsearch",
        "Minio",
        "Docker",
        "React.js",
        "Redux",
        "SASS",
        "Git",
        "Azure",
      ],
    },
    {
      id: "exp-junior-loop",
      title: "Junior Software Engineer",
      company: "Loop Technology Ltd",
      companyUrl: "https://looptechnology.com",
      period: "09/2021 - 03/2023",
      location: "In office · Dorchester, United Kingdom",
      logoSrc: "/logos/Loop.jpeg",
      logoAlt: "Loop Technology logo",
      descriptionLines: [
        "Developed software solutions using .NET and Blazor technologies.",
        "Gained experience in full-stack development and worked on various client projects.",
      ],
      technologies: [
        ".NET (C#)",
        "Blazor",
        "JQuery",
        "Bootstrap CSS",
        "C",
        "C++",
        "Python",
        "Git",
      ],
    },
    {
      id: "exp-intern-loop",
      title: "Software Engineering Intern",
      company: "Loop Technology Ltd",
      companyUrl: "https://looptechnology.com",
      period: "07/2019 - 09/2019",
      location: "In office · Dorchester, United Kingdom",
      logoSrc: "/logos/Loop.jpeg",
      logoAlt: "Loop Technology logo",
      descriptionLines: [
        "Gained foundational experience in software development, working on projects and learning industry best practices.",
      ],
      technologies: [
        ".NET (C#)",
        "Blazor",
        "JQuery",
        "Bootstrap CSS",
        "C",
        "C++",
        "Python",
        "Git",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="min-h-screen w-full flex items-center justify-center bg-background py-16"
    >
      <div className="px-8 sm:px-12 lg:px-28 max-w-6xl w-full">
        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold tracking-tight text-start mb-16">
          Experience
        </h2>
        <div className="space-y-10 sm:space-y-12 lg:space-y-14">
          {experiences.map((exp, idx) => {
            const side = idx % 2 === 0 ? "left" : "right";

            return (
              <ExperienceCard
                key={exp.id}
                experience={exp}
                side={side}
                index={idx}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
