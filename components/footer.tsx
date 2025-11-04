"use client"
import { Mail, Phone, Linkedin, Twitter, Facebook } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-foreground/5 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-4">ADVOCATE</h3>
            <p className="text-foreground/60 leading-relaxed">
              Dedicated to providing exceptional legal representation and advocacy.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["About", "Practice Areas", "Experience", "Testimonials"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-foreground/60 hover:text-primary transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Services</h4>
            <ul className="space-y-2">
              {["Criminal Defense", "Family Law", "Real Estate", "Business Law"].map((service) => (
                <li key={service}>
                  <a href="#" className="text-foreground/60 hover:text-primary transition-colors duration-300">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-foreground mb-4">Contact</h4>
            <div className="space-y-3">
              <a
                href="tel:5551234567"
                className="flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors duration-300"
              >
                <Phone size={18} />
                <span>(555) 123-4567</span>
              </a>
              <a
                href="mailto:hello@advocate.com"
                className="flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors duration-300"
              >
                <Mail size={18} />
                <span>hello@advocate.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          {/* Social Links */}
          <div className="flex justify-center gap-6 mb-8">
            {[
              { icon: Linkedin, href: "#" },
              { icon: Twitter, href: "#" },
              { icon: Facebook, href: "#" },
            ].map((social, index) => {
              const Icon = social.icon
              return (
                <a
                  key={index}
                  href={social.href}
                  className="p-3 rounded-lg bg-foreground/5 hover:bg-primary/10 transition-colors duration-300"
                  aria-label="Social link"
                >
                  <Icon className="w-5 h-5 text-primary" />
                </a>
              )
            })}
          </div>

          {/* Copyright */}
          <p className="text-center text-foreground/60 text-sm">
            © 2025 Advocate Legal. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  )
}
