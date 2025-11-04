"use client"

import { ArrowRight } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="slide-up">
          <div className="inline-block px-4 py-2 bg-secondary/10 border border-secondary/20 rounded-full mb-6">
            <span className="text-primary text-sm font-semibold">Welcome to Excellence</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-pretty">
            Your Voice in <span className="gradient-text">Legal Advocacy</span>
          </h1>

          <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
            Expert legal representation with over 15 years of experience defending your rights. Committed to justice,
            integrity, and results.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <button className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 flex items-center justify-center gap-2 hover-scale">
              Schedule Consultation
              <ArrowRight size={20} />
            </button>
            <button className="px-8 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all duration-300">
              Learn More
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
            <div>
              <div className="text-3xl font-bold gradient-text mb-2">500+</div>
              <div className="text-sm text-foreground/60">Cases Won</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text mb-2">15+</div>
              <div className="text-sm text-foreground/60">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text mb-2">98%</div>
              <div className="text-sm text-foreground/60">Client Satisfaction</div>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative fade-in">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-2xl"></div>
            <img
              src="/professional-lawyer-office.png"
              alt="Professional advocate"
              className="relative rounded-2xl w-full h-auto object-cover shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
