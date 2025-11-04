"use client"

import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Client",
    content:
      "The best decision I made was hiring this advocate. Exceptional legal strategy and unwavering support throughout my case.",
    rating: 5,
  },
  {
    name: "James Rodriguez",
    role: "Business Owner",
    content:
      "Professional, knowledgeable, and results-driven. Navigated complex business disputes with confidence and expertise.",
    rating: 5,
  },
  {
    name: "Emily Chen",
    role: "Client",
    content:
      "Compassionate and thorough. Made a difficult situation manageable with clear guidance and strategic advocacy.",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold text-sm">TESTIMONIALS</span>
          <h2 className="text-5xl font-bold mt-2 mb-4 text-pretty">Client Success Stories</h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Real feedback from clients who've experienced excellence
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="slide-up group p-8 rounded-xl bg-card border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-lg"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground/80 mb-6 italic leading-relaxed">"{testimonial.content}"</p>
              <div>
                <p className="font-bold text-foreground">{testimonial.name}</p>
                <p className="text-foreground/60 text-sm">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
