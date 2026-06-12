import { Layout } from "@/components/Layout";

export default function ProfilePage() {
  return (
    <Layout>
      <h1 className="mb-6 text-3xl font-bold">Profile Management</h1>
      <form className="card-3d grid gap-4 p-6 md:grid-cols-2" aria-label="Profile form">
        <input className="rounded-md border p-2" type="text" placeholder="Full name" aria-label="Full name" />
        <input className="rounded-md border p-2" type="number" placeholder="Weight goal (kg)" aria-label="Weight goal" />
        <textarea className="rounded-md border p-2 md:col-span-2" rows={4} placeholder="Health preferences (Ayurveda, diet type, allergies)" aria-label="Health preferences" />
        <button type="button" className="rounded-md bg-cyan-500 px-4 py-2 font-semibold text-white hover:bg-cyan-600 md:col-span-2">Save Profile</button>
      </form>
    </Layout>
  );
}
