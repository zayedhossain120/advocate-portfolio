"use client"

const experiences = [
  {
    year: "2024-Present",
    title: "Senior Advocate",
    company: "Legal Excellence Associates",
    description:
      "Leading complex cases and managing a team of junior attorneys. Specializing in high-profile litigation and appellate work.",
  },
  {
    year: "2018-2024",
    title: "Lead Attorney",
    company: "Justice & Partners Law Firm",
    description:
      "Managed case portfolio of 200+ active cases. Successfully defended numerous clients in state and federal courts.",
  },
  {
    year: "2015-2018",
    title: "Associate Attorney",
    company: "Central Law Group",
    description:
      "Developed expertise in multiple practice areas while building strong client relationships and courtroom presence.",
  },
  {
    year: "2013-2015",
    title: "Legal Associate",
    company: "City Legal Services",
    description:
      "Gained foundational experience in criminal and civil law, focusing on client advocacy and case preparation.",
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold text-sm">BACKGROUND</span>
          <h2 className="text-5xl font-bold mt-2 mb-4 text-pretty">Professional Experience</h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            A decade of excellence in legal advocacy and representation
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="slide-up group relative p-8 rounded-xl bg-background border border-border hover:border-primary/50 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="inline-block px-4 py-2 bg-accent/20 rounded-lg">
                    <span className="text-accent font-bold text-sm">{exp.year}</span>
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold text-foreground mb-2">{exp.title}</h3>
                  <p className="text-primary font-semibold mb-2">{exp.company}</p>
                  <p className="text-foreground/70 leading-relaxed">{exp.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
