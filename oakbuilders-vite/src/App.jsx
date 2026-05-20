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
  ];

  return (
    <div className="bg-white text-black min-h-screen">
      <section className="bg-black text-white py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-6xl font-bold mb-6">Oak Builders</h1>
          <p className="text-2xl mb-6">
            Commercial & Residential Remodeling Done Right
          </p>

          <p className="text-lg max-w-3xl text-gray-300 mb-10">
            Kitchens, drywall, painting, flooring, ACT ceilings,
            metal framing, trim carpentry, and commercial remodeling across Illinois.
          </p>

          <div className="flex gap-4 flex-wrap">
            <a
              href="tel:8157620709"
              className="bg-white text-black px-8 py-4 rounded-xl font-semibold"
            >
              Call Now
            </a>

            <a
              href="mailto:1978joseg@gmail.com"
              className="border border-white px-8 py-4 rounded-xl"
            >
              Free Estimate
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-100">
        <div className="max-w-5xl mx-auto bg-white rounded-3xl p-10 shadow-xl">
          <div className="text-yellow-500 text-3xl mb-5">★★★★★</div>

          <p className="text-2xl leading-relaxed mb-6 italic">
            “I wish I could give Oak Builders 10 stars! Jose and his team transformed our home with exceptional craftsmanship and professionalism.”
          </p>

          <h3 className="font-bold text-xl">Martin Pireh</h3>
          <p className="text-gray-500">Crystal Lake Remodeling Project</p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-12 text-center">Featured Projects</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div
                key={project.title}
                className="bg-white rounded-3xl overflow-hidden shadow-lg border"
              >
                <div className="h-64 bg-gray-300"></div>

                <div className="p-8">
                  <p className="uppercase text-sm text-gray-500 mb-2">
                    {project.location}
                  </p>

                  <h3 className="text-2xl font-bold mb-4">
                    {project.title}
                  </h3>

                  <p className="text-gray-600">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black text-white py-20 px-6 text-center">
        <h2 className="text-5xl font-bold mb-6">
          Request a Free Estimate
        </h2>

        <p className="text-gray-300 text-lg mb-10">
          Contact Oak Builders today for residential and commercial remodeling services.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="tel:8157620709"
            className="border border-white px-8 py-4 rounded-xl"
          >
            815-762-0709
          </a>

          <a
            href="mailto:1978joseg@gmail.com"
            className="border border-white px-8 py-4 rounded-xl"
          >
            1978joseg@gmail.com
          </a>
        </div>
      </section>
    </div>
  );
}
