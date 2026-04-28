import { FileText } from "lucide-react";
import Image from "next/image";
import SocialIcons from "./SocialIcons";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen w-full flex items-center justify-center bg-background py-12 lg:py-16"
    >
      <div className="px-6 sm:px-12 lg:px-28 max-w-6xl w-full">
        <div className="flex flex-col gap-6 lg:gap-12">
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-bold tracking-tight">
            Who goes there?
          </h2>

          <div className="flex flex-col lg:grid lg:grid-cols-12 gap-6 lg:gap-0 items-center lg:items-start relative">
            {/* Profile Image */}
            <div className="w-full max-w-xs sm:max-w-sm lg:max-w-none lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:pt-12 relative z-0 group">
              <Image
                src="/AboutMe.jpg"
                alt="Angus Gaukroger - Software Engineer"
                width={450}
                height={450}
                className="rounded-2xl shadow-2xl object-cover w-full transition-all duration-500 group-hover:scale-105 group-hover:shadow-neon-blue/20 group-hover:shadow-3xl"
                priority
              />
            </div>

            {/* About Text - Overlapping Card */}
            <div className="w-full lg:col-span-8 lg:col-start-5 lg:row-start-1 lg:pl-8 lg:pt-24 relative z-10">
              <div className="bg-white rounded-2xl shadow-2xl border border-foreground/10 transition-all duration-500 hover:shadow-3xl hover:border-foreground/20 hover:-translate-y-1 overflow-hidden">
                <div className="h-1.5 w-full bg-mauve" />
                <div className="p-6 sm:p-8 lg:p-10 space-y-4 lg:space-y-6">
                  <div className="text-base sm:text-lg lg:text-xl font-body leading-relaxed space-y-3 lg:space-y-4 text-foreground/90">
                    <p>
                      I'm an experienced Software Engineer with expertise in the
                      design, testing and maintenance of secure software
                      systems.
                    </p>
                    <p className="hidden sm:block">
                      As an engineer, I'm comfortable using a variety of
                      technologies and working in teams to provide quality
                      feature integration and value across the stack.
                    </p>
                    <p>
                      Being an engineer is about solving problems, this means I
                      won't shy away from using the right tool for the job.
                      Whether this be a new technology or development process,
                      if it's the best way to solve the problem, I'll use it.
                    </p>
                  </div>

                  {/* CV Download Button and Social Media Icons */}
                  <div className="pt-3 lg:pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
                    <a
                      href="/assets/cv.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-neon-blue text-white rounded-lg hover:bg-neon-blue/90 transition-all duration-200 font-heading font-semibold hover:scale-105 hover:shadow-lg hover:shadow-neon-blue/50"
                    >
                      My CV
                      <FileText className="w-5 h-5" />
                    </a>

                    <SocialIcons />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
