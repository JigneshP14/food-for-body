import { Layout } from "@/components/Layout";
import { Hero } from "@/components/Hero";

const cards = [
  "Personalized nutrition plans",
  "1:1 coaching sessions",
  "Progress analytics dashboard",
  "Ayurveda-inspired wellness resources",
];

export default function HomePage() {
  return (
    <Layout>
      <Hero />
      <section className="mt-12 grid gap-4 sm:grid-cols-2">
        {cards.map((item) => (
          <article key={item} className="card-3d p-5">
            <h3 className="text-lg font-semibold text-cyan-700">{item}</h3>
          </article>
        ))}
      </section>
    </Layout>
  );
}
