import { Hammer, Users, Clock, Award } from "lucide-react";

const values = [
  {
    icon: Hammer,
    title: "Expert Craftsmanship",
    description:
      "Every project is completed with meticulous attention to detail and professional-grade materials.",
  },
  {
    icon: Users,
    title: "Dedicated Team",
    description:
      "Our experienced crew brings years of specialized knowledge to every job site.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description:
      "We respect your time and complete projects within the agreed timeline.",
  },
  {
    icon: Award,
    title: "Quality Guaranteed",
    description:
      "We stand behind our work with comprehensive warranties and follow-up support.",
  },
];

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 bg-[var(--muted)]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[var(--accent)] uppercase tracking-[0.2em] text-sm font-medium mb-4">
              About Us
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Building Dreams
              <br />
              <span className="text-[var(--muted-foreground)]">Since 2009</span>
            </h2>
            <p className="text-[var(--muted-foreground)] text-lg leading-relaxed mb-6">
              Oak Builders has been transforming homes and commercial spaces
              across Illinois for over 15 years. {"We're"} a full-service
              remodeling company committed to delivering exceptional quality and
              craftsmanship on every project.
            </p>
            <p className="text-[var(--muted-foreground)] text-lg leading-relaxed mb-8">
              From kitchen and bathroom renovations to commercial buildouts,
              drywall, painting, flooring, and custom trim work—we handle it all
              with precision and care. Our team takes pride in turning your
              vision into reality.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-[var(--foreground)] text-[var(--background)] px-6 py-3 rounded-full font-semibold hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)] transition-colors"
              >
                Contact Us
              </a>
              <a
                href="tel:8157620709"
                className="inline-flex items-center justify-center border border-[var(--border)] px-6 py-3 rounded-full font-semibold hover:bg-[var(--secondary)] transition-colors"
              >
                815-762-0709
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {values.map((item) => (
              <div
                key={item.title}
                className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6"
              >
                <div className="w-12 h-12 rounded-full bg-[var(--accent)]/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-[var(--accent)]" />
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
