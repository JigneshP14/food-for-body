import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="grid gap-8 md:grid-cols-2 md:items-center">
      <div>
        <p className="mb-3 inline-flex rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700">Ayurveda • Yoga • Mindful Living</p>
        <h1 className="mb-4 text-4xl font-bold leading-tight md:text-5xl">
          Holistic wellness for <span className="text-cyan-600">mind, body, and spirit</span>
        </h1>
        <p className="mb-6 text-gray-700">
          Personalized nutrition, coaching, and progress tracking blending Indian health sciences with modern evidence-based care.
        </p>
        <div className="flex gap-3">
          <a href="/booking" className="rounded-lg bg-cyan-500 px-5 py-3 font-semibold text-white hover:bg-cyan-600">Book Consultation</a>
          <a href="/services" className="rounded-lg border border-black px-5 py-3 font-semibold text-black hover:bg-black hover:text-white">Explore Services</a>
        </div>
      </div>
      <motion.div whileHover={{ y: -6, rotateX: 2 }} transition={{ type: "spring", stiffness: 120 }} className="card-3d p-8">
        <h3 className="mb-3 text-xl font-semibold text-cyan-700">This Week Snapshot</h3>
        <ul className="space-y-2 text-sm">
          <li>• 3 Yoga sessions completed</li>
          <li>• 5-day sattvic meal adherence</li>
          <li>• Pranayama streak: 7 days</li>
          <li>• Mindful sleep score improved by 12%</li>
        </ul>
      </motion.div>
    </section>
  );
}
