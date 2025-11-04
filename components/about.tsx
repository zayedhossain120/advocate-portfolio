"use client"

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="fade-in">
            <img
              src="/law-books-and-legal-documents.jpg"
              alt="Legal expertise"
              className="rounded-xl w-full h-auto object-cover shadow-lg"
            />
          </div>

          {/* Content */}
          <div className="slide-up">
            <span className="text-accent font-semibold text-sm">ABOUT ME</span>
            <h2 className="text-5xl font-bold mb-6 mt-2 text-pretty">Dedicated to Your Legal Success</h2>

            <p className="text-foreground/70 mb-6 leading-relaxed">
              With over 15 years of dedicated legal practice, I've built a reputation for providing exceptional advocacy
              across multiple practice areas. My approach combines rigorous legal analysis with compassionate client
              representation.
            </p>

            <p className="text-foreground/70 mb-8 leading-relaxed">
              I believe every case deserves meticulous attention and strategic thinking. Whether you're facing criminal
              charges, navigating civil disputes, or seeking family law guidance, I'm here to protect your interests and
              fight for the best possible outcome.
            </p>

            <ul className="space-y-4">
              {[
                "Comprehensive case analysis and strategy",
                "Client-centered communication",
                "Proven trial and negotiation skills",
                "Extensive courtroom experience",
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent"></div>
                  <span className="text-foreground/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
