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

export function Services() {
  return (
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
  );
}
