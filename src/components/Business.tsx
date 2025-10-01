export default function Business() {
  const services = [
    {
      id: "web-dev",
      title: "Web Development",
      description: "Custom web applications built with modern frameworks and best practices. From simple landing pages to complex full-stack applications.",
      features: [
        "Responsive Design",
        "Performance Optimization",
        "SEO Friendly",
        "Scalable Architecture"
      ]
    },
    {
      id: "consulting",
      title: "Technical Consulting",
      description: "Expert guidance on technology decisions, architecture design, and best practices to help your projects succeed.",
      features: [
        "Architecture Review",
        "Code Quality Assessment",
        "Technology Stack Selection",
        "Team Mentoring"
      ]
    },
    {
      id: "maintenance",
      title: "Maintenance & Support",
      description: "Ongoing support and maintenance for existing applications. Bug fixes, updates, and feature enhancements.",
      features: [
        "Bug Fixes",
        "Security Updates",
        "Feature Enhancements",
        "Performance Monitoring"
      ]
    }
  ];

  return (
    <section id="business" className="min-h-screen w-full flex items-center justify-center bg-background py-16">
      <div className="px-8 sm:px-12 lg:px-28 max-w-6xl w-full">
        <div className="text-start mb-16">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold tracking-tight mb-6">
            Services
          </h2>
          <p className="text-xl font-body text-foreground/80 max-w-3xl mx-auto">
            Offering professional software development services to help bring your ideas to life. 
            Let's build something amazing together.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div 
              key={service.id}
              className="bg-card rounded-lg p-8 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <h3 className="text-2xl sm:text-3xl font-heading font-semibold mb-4 text-neon-blue">
                {service.title}
              </h3>
              <p className="text-base font-body leading-relaxed mb-6 text-foreground/90">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li 
                    key={`${service.id}-${feature}`}
                    className="flex items-center text-sm font-body text-foreground/80"
                  >
                    <span className="w-1.5 h-1.5 bg-neon-blue rounded-full mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

