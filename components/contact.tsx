"use client";

import { useState } from "react";
import { Send, Phone, Mail, MapPin } from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic here
    window.location.href = `mailto:1978joseg@gmail.com?subject=Project Inquiry from ${formData.name}&body=${formData.message}%0A%0APhone: ${formData.phone}%0AService: ${formData.service}`;
  };

  return (
    <section id="contact" className="py-24 md:py-32 px-6 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <p className="text-[var(--accent)] uppercase tracking-[0.2em] text-sm font-medium mb-4">
              Get In Touch
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Request a Free
              <br />
              <span className="text-[var(--muted-foreground)]">Estimate</span>
            </h2>
            <p className="text-[var(--muted-foreground)] text-lg leading-relaxed mb-12">
              Ready to transform your space? Contact us today for a free
              consultation and estimate. {"We're"} here to bring your vision to
              life.
            </p>

            <div className="space-y-6">
              <a
                href="tel:8157620709"
                className="flex items-center gap-4 group"
              >
                <div className="w-14 h-14 rounded-full bg-[var(--card)] border border-[var(--border)] flex items-center justify-center group-hover:border-[var(--accent)] transition-colors">
                  <Phone className="w-6 h-6 text-[var(--accent)]" />
                </div>
                <div>
                  <p className="text-sm text-[var(--muted-foreground)]">
                    Call us
                  </p>
                  <p className="text-lg font-semibold">815-762-0709</p>
                </div>
              </a>

              <a
                href="mailto:1978joseg@gmail.com"
                className="flex items-center gap-4 group"
              >
                <div className="w-14 h-14 rounded-full bg-[var(--card)] border border-[var(--border)] flex items-center justify-center group-hover:border-[var(--accent)] transition-colors">
                  <Mail className="w-6 h-6 text-[var(--accent)]" />
                </div>
                <div>
                  <p className="text-sm text-[var(--muted-foreground)]">
                    Email us
                  </p>
                  <p className="text-lg font-semibold">1978joseg@gmail.com</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[var(--card)] border border-[var(--border)] flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-[var(--accent)]" />
                </div>
                <div>
                  <p className="text-sm text-[var(--muted-foreground)]">
                    Serving
                  </p>
                  <p className="text-lg font-semibold">Illinois</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[var(--card)] border border-[var(--border)] rounded-3xl p-8 md:p-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full bg-[var(--background)] border border-[var(--border)] rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--accent)] transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-[var(--background)] border border-[var(--border)] rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--accent)] transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium mb-2"
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full bg-[var(--background)] border border-[var(--border)] rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--accent)] transition-colors"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="block text-sm font-medium mb-2"
                >
                  Service Needed
                </label>
                <select
                  id="service"
                  value={formData.service}
                  onChange={(e) =>
                    setFormData({ ...formData, service: e.target.value })
                  }
                  className="w-full bg-[var(--background)] border border-[var(--border)] rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--accent)] transition-colors"
                >
                  <option value="">Select a service</option>
                  <option value="kitchen">Kitchen Remodeling</option>
                  <option value="bathroom">Bathroom Remodeling</option>
                  <option value="commercial">Commercial Remodeling</option>
                  <option value="drywall">Drywall</option>
                  <option value="painting">Painting</option>
                  <option value="flooring">Flooring</option>
                  <option value="doors-trim">Door & Trim Installation</option>
                  <option value="act-ceilings">ACT Ceilings</option>
                  <option value="metal-framing">Metal Framing</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  Project Details
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-[var(--background)] border border-[var(--border)] rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--accent)] transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[var(--accent)] text-[var(--accent-foreground)] px-8 py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity"
              >
                Send Message
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
