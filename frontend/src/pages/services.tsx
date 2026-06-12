import { Layout } from "@/components/Layout";

const tiers = [
  { name: "Starter", price: "₹2,999/mo", features: ["Monthly plan", "Chat support"] },
  { name: "Transformation", price: "₹5,999/mo", features: ["Weekly consult", "Progress analytics", "Meal tracking"] },
  { name: "Elite", price: "₹9,999/mo", features: ["Unlimited coaching", "Custom workout", "Priority support"] },
];

export default function ServicesPage() {
  return (
    <Layout>
      <h1 className="mb-6 text-3xl font-bold">Services & Packages</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {tiers.map((tier) => (
          <article key={tier.name} className="card-3d p-5">
            <h2 className="text-xl font-semibold text-cyan-700">{tier.name}</h2>
            <p className="my-3 text-2xl font-bold">{tier.price}</p>
            <ul className="space-y-1 text-sm">{tier.features.map((f) => <li key={f}>• {f}</li>)}</ul>
          </article>
        ))}
      </div>
    </Layout>
  );
}
