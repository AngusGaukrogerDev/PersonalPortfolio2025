// import Image from "next/image";
import SocialIcons from "./SocialIcons";
import { FileText } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="min-h-screen w-full flex items-center justify-center bg-background">
      <div className="text-start px-8 sm:px-12 lg:px-28 max-w-6xl">
        <div className="flex flex-col gap-8">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold tracking-tight">
            Hello? Who is this?
          </h2>
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
            {/* <div className="flex-shrink-0 w-full lg:w-auto">
              <Image
                src="/AboutMe.jpg"
                alt="About Me"
                width={800}
                height={800}
                className="rounded-lg shadow-lg object-cover w-full max-w-lg mx-auto lg:mx-0"
              />
            </div> */}
            <div className="text-lg sm:text-xl lg:text-2xl font-body leading-relaxed space-y-6 flex-1">
              <p>
                  I'm an experienced Software Developer with expertise in the design, testing and maintenance of secure software systems. 
              </p>
              <p>
                  As a developer, I'm comfortable using a variety of technologies and working in teams to provide quality feature integration and value across the stack. 
              </p>
              <p>
                  Being a developer is about solving problems, this means I won't shy away from using the right tool for the job. Whether this be a new technology or development process, if it's the best way to solve the problem, I'll use it.
              </p>
              
              {/* CV Download Button and Social Media Icons */}
              <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <a
                  href="/assets/cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-neon-blue text-background rounded-lg hover:bg-primary/90 transition-colors duration-200 font-medium"
                >
                  <FileText className="w-5 h-5" />
                  My CV
                </a>
                
                <SocialIcons />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

