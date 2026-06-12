import { Layout } from "@/components/Layout";

export default function LoginPage() {
  return (
    <Layout>
      <h1 className="mb-6 text-3xl font-bold">Login</h1>
      <form className="card-3d mx-auto grid max-w-md gap-4 p-6" aria-label="Login form">
        <input className="rounded-md border p-2" type="email" placeholder="Email" aria-label="Email" />
        <input className="rounded-md border p-2" type="password" placeholder="Password" aria-label="Password" />
        <button type="button" className="rounded-md bg-cyan-500 px-4 py-2 font-semibold text-white hover:bg-cyan-600">Sign In</button>
        <button type="button" className="rounded-md border px-4 py-2">Continue with Google/Facebook</button>
      </form>
    </Layout>
  );
}
