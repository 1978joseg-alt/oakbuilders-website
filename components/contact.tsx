export function Contact() {
  return (
    <section className="py-24 px-6 bg-black text-white">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-5xl font-bold mb-6 text-balance">
          Request a Free Estimate
        </h2>

        <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
          Contact Oak Builders today for residential and commercial remodeling
          services across Illinois.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-6 text-lg">
          <a
            href="tel:8157620709"
            className="border border-white rounded-2xl px-8 py-4 hover:bg-white hover:text-black transition"
          >
            815-762-0709
          </a>

          <a
            href="mailto:1978joseg@gmail.com"
            className="border border-white rounded-2xl px-8 py-4 hover:bg-white hover:text-black transition"
          >
            1978joseg@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
