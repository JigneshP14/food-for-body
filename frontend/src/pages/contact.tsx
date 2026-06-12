import { Layout } from "@/components/Layout";

export default function ContactPage() {
  return (
    <Layout>
      <h1 className="mb-6 text-3xl font-bold">Contact Us</h1>
      <form className="card-3d grid gap-4 p-6" aria-label="Contact form">
        <input className="rounded-md border p-2" type="text" placeholder="Your name" aria-label="Name" />
        <input className="rounded-md border p-2" type="email" placeholder="Email" aria-label="Email" />
        <textarea className="rounded-md border p-2" rows={5} placeholder="How can we help?" aria-label="Message" />
        <button type="button" className="rounded-md bg-cyan-500 px-4 py-2 font-semibold text-white hover:bg-cyan-600">Send Message</button>
      </form>
    </Layout>
  );
}
