import { Github, Linkedin } from "lucide-react";

export default function SocialIcons() {
  return (
    <div className="flex justify-center items-center gap-4 mt-6">
      <a
        href="https://github.com/AngusGaukrogerDev"
        target="_blank"
        rel="noopener noreferrer"
        className="p-3 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors duration-200 group"
        aria-label="GitHub Profile"
      >
        <Github className="w-6 h-6 text-primary group-hover:scale-110 transition-transform duration-200" />
      </a>
      <a
        href="https://www.linkedin.com/in/angusgaukroger/"
        target="_blank"
        rel="noopener noreferrer"
        className="p-3 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors duration-200 group"
        aria-label="LinkedIn Profile"
      >
        <Linkedin className="w-6 h-6 text-primary group-hover:scale-110 transition-transform duration-200" />
      </a>
    </div>
  );
}
