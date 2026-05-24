import { ArrowUpRight } from "lucide-react";

const services = [
  {
    title: "Kitchen Remodeling",
    description:
      "Complete kitchen transformations from cabinets to countertops, creating functional and beautiful spaces.",
  },
  {
    title: "Bathroom Remodeling",
    description:
      "Modern bathroom renovations with premium fixtures, tile work, and elegant finishes.",
  },
  {
    title: "Commercial Remodeling",
    description:
      "Full-scale commercial buildouts, tenant improvements, and office renovations.",
  },
  {
    title: "Drywall",
    description:
      "Expert drywall installation, finishing, and repairs for seamless walls and ceilings.",
  },
  {
    title: "Painting",
    description:
      "Professional interior and exterior painting with premium materials and flawless finishes.",
  },
  {
    title: "Flooring",
    description:
      "Hardwood, tile, vinyl, and laminate flooring installation with precision craftsmanship.",
  },
  {
    title: "Door & Trim Installation",
    description:
      "Custom door installation and trim carpentry that adds character to any space.",
  },
  {
    title: "ACT Ceilings",
    description:
      "Acoustic ceiling tile systems for commercial and residential applications.",
  },
  {
    title: "Metal Framing",
    description:
      "Commercial and residential steel framing for durable, precise construction.",
  },
  {
    title: "Trim Installation",
    description:
      "Crown molding, baseboards, wainscoting, and custom trim work for elegant interiors.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 px-6 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <p className="text-[var(--accent)] uppercase tracking-[0.2em] text-sm font-medium mb-4">
              What We Do
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Our Services
            </h2>
          </div>
          <p className="text-[var(--muted-foreground)] max-w-md text-lg">
            Comprehensive remodeling and construction services for residential
            and commercial projects.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative bg-[var(--card)] border border-[var(--border)] rounded-2xl p-8 hover:border-[var(--accent)] transition-all duration-300"
            >
              <span className="absolute top-6 right-6 text-[var(--muted-foreground)] text-sm font-mono">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl font-semibold mb-3 pr-8">
                {service.title}
              </h3>
              <p className="text-[var(--muted-foreground)] leading-relaxed text-sm">
                {service.description}
              </p>
              <div className="mt-6 flex items-center gap-2 text-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-sm font-medium">Learn more</span>
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
