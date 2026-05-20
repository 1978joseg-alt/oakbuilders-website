export default function OakBuildersWebsite() {
  const projects = [
    {
      title: "Crystal Lake Painting & Flooring",
      location: "Crystal Lake, IL",
      description: "Modern interior painting, trim, and flooring transformation.",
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

  const services = [
    "ACT Ceilings",
    "Metal Framing",
    "Drywall",
    "Painting",
    "Flooring",
    "Doors & Trim",
    "Kitchen Remodeling",
    "Commercial Remodeling",
  ];

  return (
    <div className="bg-white text-black min-h-screen font-sans">
      {/* Hero */}
      <section className="relative bg-black text-white overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1600&auto=format&fit=crop')" }} />

        <div className="relative max-w-7xl mx-auto px-6 py-28">
          <div className="max-w-3xl">
            <div className="inline-block border border-white/20 px-4 py-2 rounded-full text-sm mb-6 bg-white/10 backdrop-blur-sm">
              Commercial & Residential Remodeling
            </div>

            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
              Oak Builders
            </h1>

            <p className="text-2xl text-gray-300 mb-8 leading-relaxed">
              Commercial & Residential Remodeling Done Right
            </p>

            <p className="text-lg text-gray-300 max-w-2xl leading-relaxed mb-10">
              Kitchens, drywall, painting, flooring, ACT ceilings, metal framing,
              trim carpentry, commercial buildouts, and complete remodeling services across Illinois.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="tel:8157620709"
                className="bg-white text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition"
              >
                Call Now
              </a>

              <a
                href="mailto:1978joseg@gmail.com"
                className="border border-white px-8 py-4 rounded-2xl hover:bg-white hover:text-black transition"
              >
                Free Estimate
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Review */}
      <section className="py-20 px-6 bg-gray-100">
        <div className="max-w-5xl mx-auto bg-white rounded-[32px] p-10 shadow-xl">
          <div className="text-yellow-500 text-3xl mb-5">★★★★★</div>

          <p className="text-2xl leading-relaxed mb-6 text-gray-700 italic">
            “I wish I could give Oak Builders 10 stars! Jose and his team transformed our new house into a home with exceptional craftsmanship, professionalism, flooring work, painting, and attention to detail.”
          </p>

          <div>
            <h3 className="font-bold text-xl">Martin Pireh</h3>
            <p className="text-gray-500">Crystal Lake Remodeling Project</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">Services</h2>
            <p className="text-gray-600 text-lg">
              Professional remodeling and construction services.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {services.map((service) => (
              <div
                key={service}
                className="bg-gray-50 rounded-3xl p-8 border border-gray-100 hover:shadow-xl transition"
              >
                <h3 className="text-xl font-semibold">{service}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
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
              <div
                key={project.title}
                className="overflow-hidden rounded-[32px] bg-white shadow-sm hover:shadow-2xl transition"
              >
                <div className="h-72 bg-gradient-to-br from-gray-300 to-gray-100"></div>

                <div className="p-8">
                  <p className="uppercase tracking-wide text-sm text-gray-500 mb-2">
                    {project.location}
                  </p>

                  <h3 className="text-2xl font-bold mb-4">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-24 px-6 bg-black text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">Request a Free Estimate</h2>

          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
            Contact Oak Builders today for residential and commercial remodeling services across Illinois.
          </p>

          <div className="flex flex-col md:flex-row justify-center gap-6 text-lg">
            <a href="tel:8157620709" className="border border-white rounded-2xl px-8 py-4 hover:bg-white hover:text-black transition">
              815-762-0709
            </a>

            <a href="mailto:1978joseg@gmail.com" className="border border-white rounded-2xl px-8 py-4 hover:bg-white hover:text-black transition">
              1978joseg@gmail.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
