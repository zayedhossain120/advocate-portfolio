"use client"

import { Shield, Users, Home, Briefcase } from "lucide-react"

const practiceAreas = [
  {
    icon: Shield,
    title: "Criminal Defense",
    description: "Aggressive defense against criminal charges with proven results in both state and federal courts.",
  },
  {
    icon: Users,
    title: "Family Law",
    description: "Compassionate representation in divorce, custody, and family matters with focus on fair outcomes.",
  },
  {
    icon: Home,
    title: "Real Estate",
    description: "Expert guidance through property disputes, transactions, and real estate litigation.",
  },
  {
    icon: Briefcase,
    title: "Business Law",
    description: "Strategic legal advice for business transactions, contracts, and commercial disputes.",
  },
]

export default function PracticeAreas() {
  return (
    <section id="practice-areas" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold text-sm">EXPERTISE</span>
          <h2 className="text-5xl font-bold mt-2 mb-4 text-pretty">Practice Areas</h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Comprehensive legal services across multiple practice areas
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {practiceAreas.map((area, index) => {
            const Icon = area.icon
            return (
              <div
                key={index}
                className="slide-up group p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-4 inline-block p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{area.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{area.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
