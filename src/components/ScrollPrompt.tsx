export default function ScrollPrompt() {
  return (
    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in-then-bounce">
      <p className="text-sm font-body text-foreground/70 mb-1">
        Scroll to explore
      </p>
      <a href="#about" className="group">
        <span className="sr-only">Scroll to about section</span>
        <svg
          className="w-6 h-6 text-neon-blue group-hover:text-foreground transition-colors duration-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </a>
    </div>
  );
}
