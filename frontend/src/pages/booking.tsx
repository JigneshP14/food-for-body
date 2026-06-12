import { Layout } from "@/components/Layout";

export default function BookingPage() {
  return (
    <Layout>
      <h1 className="mb-6 text-3xl font-bold">Book Appointment</h1>
      <form className="card-3d grid gap-4 p-6 md:grid-cols-2" aria-label="Booking form">
        <label className="text-sm">Coach<select className="mt-1 w-full rounded-md border p-2"><option>Riya Sharma</option><option>Arjun Patel</option></select></label>
        <label className="text-sm">Date<input type="date" className="mt-1 w-full rounded-md border p-2" /></label>
        <label className="text-sm">Time<input type="time" className="mt-1 w-full rounded-md border p-2" /></label>
        <label className="text-sm">Package<select className="mt-1 w-full rounded-md border p-2"><option>Starter</option><option>Transformation</option><option>Elite</option></select></label>
        <button type="button" className="rounded-md bg-cyan-500 px-4 py-2 font-semibold text-white hover:bg-cyan-600 md:col-span-2">Confirm Booking</button>
      </form>
    </Layout>
  );
}
