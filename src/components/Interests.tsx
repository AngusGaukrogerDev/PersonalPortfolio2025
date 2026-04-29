import { Guitar, Languages, Plane, Trophy } from "lucide-react";

export default function Interests() {
  return (
    <section
      id="interests"
      className="min-h-screen w-full flex items-center justify-center bg-background py-16"
    >
      <div className="px-8 sm:px-12 lg:px-28 max-w-6xl w-full">
        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold tracking-tight text-start mb-4">
          Beyond the Code
        </h2>
        <p className="text-lg sm:text-xl font-body text-foreground/70 mb-12 max-w-2xl">
          When I'm not shipping software, you'll usually find me doing one of
          these.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Languages - large card */}
          <article className="lg:col-span-7 group bg-white rounded-2xl border border-foreground/10 shadow-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-foreground/20">
            <div className="h-1.5 w-full bg-mauve" />
            <div className="p-6 sm:p-8">
              <div className="flex items-start gap-4 mb-5">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-mauve/10 text-mauve shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <Languages className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-2xl font-heading font-semibold text-foreground">
                    Languages
                  </h3>
                  <p className="text-sm font-body text-foreground/60">
                    Collecting fluencies, one conjugation at a time.
                  </p>
                </div>
              </div>

              <ul className="space-y-4">
                <li className="flex items-center gap-4">
                  <span
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-foreground/5 border border-foreground/10 font-heading font-semibold text-sm text-foreground"
                    aria-hidden="true"
                  >
                    ES
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2 flex-wrap">
                      <p className="font-heading font-semibold text-foreground">
                        Spanish
                      </p>
                      <span className="text-xs font-body uppercase tracking-wider text-mauve">
                        Converstionally Fluent
                      </span>
                    </div>
                    <div
                      className="mt-1.5 flex gap-1"
                      role="img"
                      aria-label="Proficiency: 5 out of 5"
                    >
                      {[0, 1, 2, 3, 4].map((i) => (
                        <span
                          key={`es-${i}`}
                          className="h-1.5 flex-1 rounded-full bg-mauve"
                        />
                      ))}
                    </div>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <span
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-foreground/5 border border-foreground/10 font-heading font-semibold text-sm text-foreground"
                    aria-hidden="true"
                  >
                    DE
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2 flex-wrap">
                      <p className="font-heading font-semibold text-foreground">
                        German
                      </p>
                      <span className="text-xs font-body uppercase tracking-wider text-foreground/60">
                        Beginner · A1 Course in the Goethe-Institut
                      </span>
                    </div>
                    <div
                      className="mt-1.5 flex gap-1"
                      role="img"
                      aria-label="Proficiency: 1 out of 5"
                    >
                      {[0, 1, 2, 3, 4].map((i) => (
                        <span
                          key={`de-${i}`}
                          className={`h-1.5 flex-1 rounded-full ${
                            i < 1 ? "bg-mauve" : "bg-foreground/10"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </article>

          {/* Music */}
          <article className="lg:col-span-5 group bg-white rounded-2xl border border-foreground/10 shadow-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-foreground/20">
            <div className="h-1.5 w-full bg-mauve" />
            <div className="p-6 sm:p-8 h-full flex flex-col">
              <div className="flex items-start gap-4 mb-5">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-mauve/10 text-mauve shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <Guitar className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-2xl font-heading font-semibold text-foreground">
                    Music
                  </h3>
                  <p className="text-sm font-body text-foreground/60">
                    Six strings, four strings, all the strings.
                  </p>
                </div>
              </div>
              <p className="font-body text-foreground/80 leading-relaxed mb-5">
                I play both guitar and bass — guitar for the melodies, bass for
                the groove that holds everything together.
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-foreground/5 border border-foreground/10 text-sm font-body text-foreground">
                  Guitar
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-foreground/5 border border-foreground/10 text-sm font-body text-foreground">
                  Bass
                </span>
              </div>
            </div>
          </article>

          {/* Football */}
          <article className="lg:col-span-5 group bg-white rounded-2xl border border-foreground/10 shadow-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-foreground/20">
            <div className="h-1.5 w-full bg-mauve" />
            <div className="p-6 sm:p-8 h-full flex flex-col">
              <div className="flex items-start gap-4 mb-5">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-mauve/10 text-mauve shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <Trophy className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-2xl font-heading font-semibold text-foreground">
                    Football
                  </h3>
                  <p className="text-sm font-body text-foreground/60">
                    The beautiful game.
                  </p>
                </div>
              </div>
              <p className="font-body text-foreground/80 leading-relaxed">
                Whether it's playing five-a-side, watching Manchester United
                play, or monitoring Fabrizio Romano's tweets — football is
                always on.
              </p>
            </div>
          </article>

          {/* Travel - large card */}
          <article className="lg:col-span-7 group bg-white rounded-2xl border border-foreground/10 shadow-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-foreground/20">
            <div className="h-1.5 w-full bg-mauve" />
            <div className="p-6 sm:p-8 h-full flex flex-col">
              <div className="flex items-start gap-4 mb-5">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-mauve/10 text-mauve shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <Plane className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-2xl font-heading font-semibold text-foreground">
                    Travel
                  </h3>
                  <p className="text-sm font-body text-foreground/60">
                    New places, new perspectives.
                  </p>
                </div>
              </div>
              <p className="font-body text-foreground/80 leading-relaxed">
                Travel is what ties the rest together — practising languages
                with locals, experiencing a football match in another city, and
                finding the kind of stories you can't get from a screen.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
