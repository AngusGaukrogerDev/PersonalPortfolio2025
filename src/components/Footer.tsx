export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-background border-t border-foreground/10 py-6">
      <div className="px-8 sm:px-12 lg:px-28 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm font-body text-foreground/70">
          <p>
            © {currentYear} Angus Gaukroger. All rights reserved.
          </p>
          <p>
            Like what you see? Check out <a 
              href="https://www.pitahayalabs.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-neon-blue hover:text-neon-blue/80 transition-colors font-semibold"
            >
              Pitahaya Labs
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
