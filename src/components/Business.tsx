"use client";

import Image from "next/image";
import { useState } from "react";

export default function Business() {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      id: "mvp-development",
      title: "MVP Development",
      description:
        "Transform your vision into a fully functional MVP. We build high-quality products using cutting-edge technologies, keeping you in the loop every step of the way.",
      features: [
        "Rapid Prototyping",
        "Modern Tech Stack",
        "Iterative Development",
        "Market-Ready Solutions",
      ],
      number: "01",
    },
    {
      id: "technical-cofounding",
      title: "Technical Co-Founding",
      description:
        "More than just Engineers - we're your technical co-founders. We work alongside you to bring your app idea to life and fill your gap in the market.",
      features: [
        "Strategic Partnership",
        "End-to-End Development",
        "Technology Leadership",
        "Product Strategy",
      ],
      number: "02",
    },
    {
      id: "fullstack-development",
      title: "Full-Stack Development",
      description:
        "Complete software development services from frontend to backend. Integrated payment gateways, responsive design, and scalable architecture tailored to your needs.",
      features: [
        "Next.js & Modern Frameworks",
        "Payment Integration",
        "Database Design",
        "Cloud Deployment",
      ],
      number: "03",
    },
  ];

  return (
    <section
      id="business"
      className="min-h-screen w-full flex items-center justify-center bg-background py-16 relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-neon-blue/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-neon-purple/20 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      <div className="px-6 sm:px-12 lg:px-28 max-w-7xl w-full relative z-10">
        {/* Header with Logo Space */}
        <div className="text-start mb-12 lg:mb-16">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-8">
            <div className="flex-1 flex flex-col gap-4 lg:gap-6">
              <div>
                <h2 className="text-4xl sm:text-5xl lg:text-7xl font-heading font-bold tracking-tight mb-4 lg:mb-6 text-foreground">
                  Pitahaya Labs
                </h2>
                <p className="text-base sm:text-lg lg:text-xl font-body text-foreground/80 max-w-3xl">
                  My business Pitahaya Labs provides software development
                  services for businesses with great ideas. Find out here, or
                  visit our main site.
                </p>
              </div>

              <a
                href="https://www.pitahayalabs.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-neon-blue hover:bg-neon-blue/90 text-white font-heading font-semibold rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-neon-blue/50 group w-fit"
              >
                Visit Pitahaya Labs
                <svg
                  className="w-5 h-5 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            </div>

            {/* Logo - Hidden on mobile */}
            <div className="hidden lg:flex flex-shrink-0 w-32 h-32 items-center justify-center">
              <Image
                src="/pitahaya-labs-logo.svg"
                alt="Pitahaya Labs Icon"
                width={128}
                height={128}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Mobile: Compact Accordion */}
        <div className="lg:hidden space-y-3">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="bg-card rounded-lg border border-foreground/10"
            >
              <button
                type="button"
                onClick={() =>
                  setActiveService(activeService === index ? -1 : index)
                }
                className="w-full text-left p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-heading font-bold text-neon-blue">
                    {service.number}
                  </span>
                  <h3 className="text-lg font-heading font-semibold text-foreground">
                    {service.title}
                  </h3>
                </div>
                <svg
                  className={`w-5 h-5 flex-shrink-0 transition-transform text-foreground/60 ${
                    activeService === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {activeService === index && (
                <div className="px-4 pb-4 space-y-3 border-t border-foreground/10 pt-4">
                  <p className="text-sm font-body text-foreground/80">
                    {service.description}
                  </p>
                  <div className="space-y-2">
                    {service.features.map((feature) => (
                      <div
                        key={`${service.id}-${feature}`}
                        className="flex items-center gap-2 text-sm"
                      >
                        <div className="w-4 h-4 rounded-full bg-neon-blue flex items-center justify-center flex-shrink-0">
                          <svg
                            className="w-2.5 h-2.5 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={3}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                        <span className="text-foreground/90 font-body">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Desktop: Interactive Services Display */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-12 items-start">
          {/* Service Tabs */}
          <div className="space-y-4">
            {services.map((service, index) => (
              <button
                type="button"
                key={service.id}
                onClick={() => setActiveService(index)}
                className={`w-full text-left p-6 rounded-xl transition-all duration-300 transform hover:scale-102 ${
                  activeService === index
                    ? "bg-neon-blue/20 border-2 border-neon-blue shadow-lg"
                    : "bg-card/50 border-2 border-transparent hover:border-foreground/20"
                }`}
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`text-5xl font-heading font-bold transition-colors ${
                      activeService === index
                        ? "text-neon-blue"
                        : "text-foreground/20"
                    }`}
                  >
                    {service.number}
                  </span>
                  <div className="flex-1">
                    <h3 className="text-2xl font-heading font-semibold mb-2 text-foreground">
                      {service.title}
                    </h3>
                    <p className="text-sm font-body text-foreground/70 line-clamp-2">
                      {service.description}
                    </p>
                  </div>
                  <svg
                    className={`w-6 h-6 flex-shrink-0 transition-transform ${
                      activeService === index
                        ? "rotate-90 text-neon-blue"
                        : "text-foreground/40"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </button>
            ))}
          </div>

          {/* Active Service Details */}
          <div className="lg:sticky lg:top-24">
            <div className="bg-card rounded-2xl p-8 shadow-2xl border border-foreground/10 backdrop-blur-sm">
              <div className="mb-6">
                <span className="inline-block px-4 py-2 bg-neon-blue/10 text-neon-blue rounded-full text-sm font-heading font-semibold mb-4">
                  {services[Math.max(0, activeService)].number}
                </span>
                <h3 className="text-3xl sm:text-4xl font-heading font-bold mb-4 text-foreground">
                  {services[Math.max(0, activeService)].title}
                </h3>
                <p className="text-lg font-body leading-relaxed text-foreground/80">
                  {services[Math.max(0, activeService)].description}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-heading font-semibold uppercase tracking-wider text-foreground/60 mb-4">
                  Key Features
                </h4>
                {services[Math.max(0, activeService)].features.map(
                  (feature, index) => (
                    <div
                      key={`${services[Math.max(0, activeService)].id}-${feature}`}
                      className="flex items-center gap-3 p-3 rounded-lg bg-background/50 transform transition-all duration-300 hover:translate-x-2"
                      style={{
                        animationDelay: `${index * 100}ms`,
                        animation: "slideIn 0.5s ease-out forwards",
                      }}
                    >
                      <div className="w-8 h-8 rounded-full bg-neon-blue flex items-center justify-center flex-shrink-0">
                        <svg
                          className="w-4 h-4 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <span className="text-base font-body text-foreground">
                        {feature}
                      </span>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  );
}
