import { Layout } from "@/components/Layout";

export default function RegisterPage() {
  return (
    <Layout>
      <h1 className="mb-6 text-3xl font-bold">Register</h1>
      <form className="card-3d mx-auto grid max-w-md gap-4 p-6" aria-label="Registration form">
        <input className="rounded-md border p-2" type="text" placeholder="Full name" aria-label="Full name" />
        <input className="rounded-md border p-2" type="email" placeholder="Email" aria-label="Email" />
        <input className="rounded-md border p-2" type="password" placeholder="Password" aria-label="Password" />
        <button type="button" className="rounded-md bg-cyan-500 px-4 py-2 font-semibold text-white hover:bg-cyan-600">Create Account</button>
      </form>
    </Layout>
  );
}
