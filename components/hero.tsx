import Image from "next/image";

export function Hero() {
  return (
    <section className="relative bg-black text-white overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1600&auto=format&fit=crop"
          alt="Modern kitchen interior"
          fill
          className="object-cover opacity-30"
          priority
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-28">
        <div className="max-w-3xl">
          <div className="inline-block border border-white/20 px-4 py-2 rounded-full text-sm mb-6 bg-white/10 backdrop-blur-sm">
            Commercial & Residential Remodeling
          </div>

          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight text-balance">
            Oak Builders
          </h1>

          <p className="text-2xl text-gray-300 mb-8 leading-relaxed">
            Commercial & Residential Remodeling Done Right
          </p>

          <p className="text-lg text-gray-300 max-w-2xl leading-relaxed mb-10">
            Kitchens, drywall, painting, flooring, ACT ceilings, metal framing,
            trim carpentry, commercial buildouts, and complete remodeling
            services across Illinois.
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
  );
}
