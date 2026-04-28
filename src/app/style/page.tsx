export default function StylePage() {
  return (
    <div className="min-h-screen p-8 sm:p-12 lg:p-20">
      <main className="max-w-4xl mx-auto space-y-12">
        {/* Hero Section */}
        <section className="text-start space-y-4">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
            Style Guide
          </h1>
          <p className="text-lg sm:text-xl max-w-2xl mx-auto">
            This is your portfolio template with custom colors and beautiful
            typography.
          </p>
        </section>

        {/* Color Palette Demo */}
        <section className="space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold">Color Palette</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="bg-background rounded-lg p-6 text-start">
              <div className="font-heading font-semibold mb-2">Background</div>
              <div className="text-sm opacity-70">Alabaster</div>
            </div>
            <div className="bg-card rounded-lg p-6 text-start">
              <div className="font-heading font-semibold mb-2">Card</div>
              <div className="text-sm opacity-70">Bone</div>
            </div>
            <div className="bg-highlight-1 text-foreground rounded-lg p-6 text-start">
              <div className="font-heading font-semibold mb-2">Highlight 1</div>
              <div className="text-sm opacity-70">Mauve</div>
            </div>
            <div className="bg-highlight-2 text-white rounded-lg p-6 text-start col-span-2 sm:col-span-1">
              <div className="font-heading font-semibold mb-2">Highlight 2</div>
              <div className="text-sm opacity-90">Neon Blue</div>
            </div>
          </div>
        </section>

        {/* Typography Demo */}
        <section className="space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold">Typography</h2>
          <div className="bg-card rounded-lg p-8 space-y-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">Heading 1 - Raleway</h1>
              <p className="text-base">
                Body text using Lora - elegant and readable serif font perfect
                for long-form content.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-2">Heading 2 - Raleway</h2>
              <p className="text-base">
                The quick brown fox jumps over the lazy dog.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">Heading 3 - Raleway</h3>
              <p className="text-base">
                A professional sans-serif for headings paired with a classic
                serif for body text.
              </p>
            </div>
          </div>
        </section>

        {/* Sample Cards */}
        <section className="space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold">Sample Cards</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-card rounded-lg p-6 space-y-3 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-highlight-2">
                Project One
              </h3>
              <p className="text-base">
                This is a sample project card showcasing the design system. The
                card background uses the bone color.
              </p>
              <button
                type="button"
                className="bg-highlight-1 hover:bg-highlight-2 text-foreground hover:text-white px-6 py-2 rounded-full font-heading font-semibold transition-colors"
              >
                Learn More
              </button>
            </div>
            <div className="bg-card rounded-lg p-6 space-y-3 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-highlight-1">
                Project Two
              </h3>
              <p className="text-base">
                Another example demonstrating how the colors work together
                harmoniously in your portfolio design.
              </p>
              <button
                type="button"
                className="bg-highlight-2 hover:bg-highlight-1 text-white hover:text-foreground px-6 py-2 rounded-full font-heading font-semibold transition-colors"
              >
                View Details
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
