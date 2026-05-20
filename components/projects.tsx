const projects = [
  {
    title: "Crystal Lake Painting & Flooring",
    location: "Crystal Lake, IL",
    description:
      "Modern interior painting, trim, and flooring transformation.",
  },
  {
    title: "ACT Ceiling Installation",
    location: "Elgin, IL",
    description: "Commercial acoustic ceiling installation and finish work.",
  },
  {
    title: "Metal Framing",
    location: "Elgin, IL",
    description: "Commercial framing and tenant buildout systems.",
  },
  {
    title: "Exterior Painting",
    location: "Barrington, IL",
    description: "Exterior transformation with premium paint finishes.",
  },
  {
    title: "Kitchen Installation",
    location: "Boulder Ridge, IL",
    description: "High-end kitchen installation and remodeling project.",
  },
  {
    title: "Wainscoting & Trim",
    location: "Rockford, IL",
    description: "Custom trim carpentry, flooring, and paint detail work.",
  },
];

export function Projects() {
  return (
    <section className="py-24 px-6 bg-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">Featured Projects</h2>
          <p className="text-gray-600 text-lg">
            Real remodeling and construction projects across Illinois.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <article
              key={project.title}
              className="overflow-hidden rounded-[32px] bg-white shadow-sm hover:shadow-2xl transition"
            >
              <div className="h-72 bg-gradient-to-br from-gray-300 to-gray-100" />

              <div className="p-8">
                <p className="uppercase tracking-wide text-sm text-gray-500 mb-2">
                  {project.location}
                </p>

                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>

                <p className="text-gray-600 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
