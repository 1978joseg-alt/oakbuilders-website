import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Kitchen Install",
    location: "Boulder Ridge, IL",
    description:
      "Complete high-end kitchen installation with custom cabinetry, quartz countertops, and premium appliances.",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Kitchen Install",
    location: "North Chicago, IL",
    description:
      "Modern kitchen remodel featuring sleek design, updated fixtures, and functional layout improvements.",
    image:
      "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Door & Trim Installation",
    location: "Barrington, IL",
    description:
      "Custom door and trim work throughout a luxury residence, enhancing architectural details.",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Wainscoting, Trim, Flooring & Paint",
    location: "Rockford, IL",
    description:
      "Comprehensive interior renovation with custom wainscoting, trim carpentry, new flooring, and professional painting.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 px-6 bg-[var(--muted)]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <p className="text-[var(--accent)] uppercase tracking-[0.2em] text-sm font-medium mb-4">
              Portfolio
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Featured Projects
            </h2>
          </div>
          <p className="text-[var(--muted-foreground)] max-w-md text-lg">
            Explore our recent work across Illinois residential and commercial
            spaces.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <article
              key={`${project.title}-${project.location}`}
              className="group relative overflow-hidden rounded-3xl bg-[var(--card)] border border-[var(--border)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image}
                  alt={`${project.title} - ${project.location}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent opacity-60" />
              </div>

              <div className="p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[var(--accent)] text-sm uppercase tracking-wide mb-2">
                      {project.location}
                    </p>
                    <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                    <p className="text-[var(--muted-foreground)] leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <div className="flex-shrink-0 w-12 h-12 rounded-full border border-[var(--border)] flex items-center justify-center group-hover:bg-[var(--accent)] group-hover:border-[var(--accent)] transition-colors">
                    <ArrowUpRight className="w-5 h-5 group-hover:text-[var(--accent-foreground)]" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
