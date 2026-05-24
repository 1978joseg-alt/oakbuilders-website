import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Martin Pireh",
    project: "Crystal Lake Remodeling",
    text: "I wish I could give Oak Builders 10 stars! Jose and his team transformed our new house into a home with exceptional craftsmanship, professionalism, flooring work, painting, and attention to detail.",
  },
  {
    name: "Sarah Mitchell",
    project: "Barrington Kitchen Remodel",
    text: "Outstanding work from start to finish. The team was punctual, professional, and the quality of work exceeded our expectations. Our new kitchen is absolutely stunning.",
  },
  {
    name: "David Thompson",
    project: "Commercial Buildout",
    text: "Oak Builders completed our office renovation on time and within budget. Their attention to detail and communication throughout the project was impressive.",
  },
];

export function Reviews() {
  return (
    <section className="py-24 md:py-32 px-6 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[var(--accent)] uppercase tracking-[0.2em] text-sm font-medium mb-4">
            Testimonials
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            What Our Clients Say
          </h2>
          <p className="text-[var(--muted-foreground)] max-w-2xl mx-auto text-lg">
            {"We're"} proud of the relationships {"we've"} built with our clients
            across Illinois.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="relative bg-[var(--card)] border border-[var(--border)] rounded-3xl p-8"
            >
              <Quote className="w-10 h-10 text-[var(--accent)] opacity-50 mb-6" />

              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-[var(--accent)] text-[var(--accent)]"
                  />
                ))}
              </div>

              <blockquote className="text-[var(--foreground)] leading-relaxed mb-8">
                {`"${review.text}"`}
              </blockquote>

              <div className="pt-6 border-t border-[var(--border)]">
                <p className="font-semibold">{review.name}</p>
                <p className="text-sm text-[var(--muted-foreground)]">
                  {review.project}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
