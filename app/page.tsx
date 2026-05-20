import { Hero } from "@/components/hero";
import { FeaturedReview } from "@/components/featured-review";
import { Services } from "@/components/services";
import { Projects } from "@/components/projects";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <main className="bg-white text-black min-h-screen font-sans">
      <Hero />
      <FeaturedReview />
      <Services />
      <Projects />
      <Contact />
    </main>
  );
}
