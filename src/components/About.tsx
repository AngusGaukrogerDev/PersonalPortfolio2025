export default function About() {
  return (
    <section id="about" className="min-h-screen w-full flex items-center justify-center bg-background">
      <div className="text-start px-8 sm:px-12 lg:px-28 max-w-6xl">
        <div className="flex flex-col gap-8">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold tracking-tight">
            About Me
          </h2>
          <div className="text-lg sm:text-xl lg:text-2xl font-body leading-relaxed space-y-6">
            <p>
              I'm a passionate software developer with a deep love for creating elegant and functional solutions. 
              My journey in tech has been driven by curiosity and a commitment to continuous learning.
            </p>
            <p>
              I specialize in building modern web applications with a focus on user experience and clean, 
              maintainable code. Whether it's front-end development, back-end architecture, or full-stack solutions, 
              I bring creativity and technical expertise to every project.
            </p>
            <p>
              When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, 
              or sharing knowledge with the developer community.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

