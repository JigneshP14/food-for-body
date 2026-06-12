import { Layout } from "@/components/Layout";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { date: "Mon", weight: 74 },
  { date: "Tue", weight: 73.8 },
  { date: "Wed", weight: 73.6 },
  { date: "Thu", weight: 73.5 },
  { date: "Fri", weight: 73.2 },
];

export default function DashboardPage() {
  return (
    <Layout>
      <h1 className="mb-6 text-3xl font-bold">Client Dashboard</h1>
      <section className="card-3d p-6">
        <h2 className="mb-4 text-xl font-semibold text-cyan-700">Progress Tracking</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="weight" stroke="#00BCD4" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>
    </Layout>
  );
}
