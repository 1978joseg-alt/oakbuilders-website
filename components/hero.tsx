import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-[var(--background)] overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=2070&auto=format&fit=crop"
          alt="Modern luxury kitchen interior"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--background)] via-[var(--background)]/80 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
        <div className="max-w-3xl">
          <p className="text-[var(--accent)] uppercase tracking-[0.2em] text-sm font-medium mb-6">
            Commercial & Residential Remodeling
          </p>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-[0.95] tracking-tight text-balance">
            Craftsmanship
            <br />
            <span className="text-[var(--muted-foreground)]">meets design</span>
          </h1>

          <p className="text-xl md:text-2xl text-[var(--muted-foreground)] mb-12 leading-relaxed max-w-xl">
            Transform your space with Oak Builders. Expert remodeling, precision
            craftsmanship, and exceptional results across Illinois.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:8157620709"
              className="group inline-flex items-center justify-center gap-3 bg-[var(--foreground)] text-[var(--background)] px-8 py-4 rounded-full font-semibold hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)] transition-colors"
            >
              Get Free Estimate
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-3 border border-[var(--border)] px-8 py-4 rounded-full font-semibold hover:bg-[var(--secondary)] transition-colors"
            >
              View Our Work
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-12 mt-16 pt-12 border-t border-[var(--border)]">
            <div>
              <p className="text-4xl font-bold text-[var(--accent)]">15+</p>
              <p className="text-sm text-[var(--muted-foreground)] mt-1">
                Years Experience
              </p>
            </div>
            <div>
              <p className="text-4xl font-bold text-[var(--accent)]">500+</p>
              <p className="text-sm text-[var(--muted-foreground)] mt-1">
                Projects Completed
              </p>
            </div>
            <div>
              <p className="text-4xl font-bold text-[var(--accent)]">100%</p>
              <p className="text-sm text-[var(--muted-foreground)] mt-1">
                Client Satisfaction
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
