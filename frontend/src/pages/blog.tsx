import { Layout } from "@/components/Layout";

const posts = [
  { title: "Sattvic Meal Prep for Busy Professionals", type: "Recipe" },
  { title: "5-Minute Pranayama for Stress Relief", type: "Health Tip" },
  { title: "Beginner Yoga Flow for Better Digestion", type: "Workout Plan" },
];

export default function BlogPage() {
  return (
    <Layout>
      <h1 className="mb-6 text-3xl font-bold">Blog & Resources</h1>
      <div className="space-y-4">
        {posts.map((post) => (
          <article key={post.title} className="card-3d p-5">
            <p className="text-sm text-cyan-600">{post.type}</p>
            <h2 className="text-xl font-semibold">{post.title}</h2>
          </article>
        ))}
      </div>
    </Layout>
  );
}
