import { Layout } from "@/components/Layout";

export default function AboutPage() {
  return (
    <Layout>
      <h1 className="mb-4 text-3xl font-bold">About Our Coaches</h1>
      <p className="mb-6 text-gray-700">Our certified coaches combine dietetics, yoga therapy, and mindful living to support sustainable wellness journeys.</p>
      <div className="grid gap-4 md:grid-cols-2">
        <article className="card-3d p-5"><h2 className="font-semibold text-cyan-700">Riya Sharma</h2><p>Clinical Nutritionist • Ayurveda Specialist</p></article>
        <article className="card-3d p-5"><h2 className="font-semibold text-cyan-700">Arjun Patel</h2><p>Strength Coach • Yoga & Pranayama Mentor</p></article>
      </div>
    </Layout>
  );
}
