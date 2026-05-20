export function FeaturedReview() {
  return (
    <section className="py-20 px-6 bg-gray-100">
      <div className="max-w-5xl mx-auto bg-white rounded-[32px] p-10 shadow-xl">
        <div className="text-yellow-500 text-3xl mb-5" aria-label="5 star rating">
          {"★".repeat(5)}
        </div>

        <blockquote className="text-2xl leading-relaxed mb-6 text-gray-700 italic">
          {
            "\"I wish I could give Oak Builders 10 stars! Jose and his team transformed our new house into a home with exceptional craftsmanship, professionalism, flooring work, painting, and attention to detail.\""
          }
        </blockquote>

        <div>
          <p className="font-bold text-xl">Martin Pireh</p>
          <p className="text-gray-500">Crystal Lake Remodeling Project</p>
        </div>
      </div>
    </section>
  );
}
