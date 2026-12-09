import { motion } from "framer-motion";
import { BookOpen, Code, Lightbulb, Target } from "lucide-react";

const features = [
  {
    title: "Beginner Friendly",
    description: "Start from scratch. Our platform is designed to guide you from your very first line of code to complex algorithms.",
    icon: <Lightbulb className="text-yellow-400" size={24} />
  },
  {
    title: "Extensive Problem Library",
    description: "Solve hundreds of problems across various difficulty levels to sharpen your logic and coding skills.",
    icon: <Code className="text-emerald-400" size={24} />
  },
  {
    title: "Master All Topics",
    description: "From Arrays and Strings to Dynamic Programming and Graphs, we have curated topics to build a strong foundation.",
    icon: <BookOpen className="text-blue-400" size={24} />
  },
  {
    title: "Interview Ready",
    description: "Prepare for technical interviews with company-specific problem sets and real-time execution environments.",
    icon: <Target className="text-red-400" size={24} />
  }
];

export default function FeaturesSection() {
  return (
    <section className="py-24 relative overflow-hidden flex justify-center w-full" style={{ background: "var(--bg-secondary)" }}>
      {/* Dot grid to match hero */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, var(--text-secondary) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          opacity: 0.05,
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-(--text-primary) mb-6">
            Your journey to <span className="text-emerald-400">mastery</span> starts here
          </h2>
          <p className="text-lg leading-relaxed text-(--text-tertiary) max-w-2xl mx-auto">
            Whether you are a beginner writing your first program or a pro brushing up on advanced data structures, our platform provides all the problems and topics you need to succeed.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 w-full max-w-5xl">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="flex items-start gap-5 p-8 rounded-3xl border bg-(--bg-primary) shadow-sm cursor-default"
              style={{ borderColor: "var(--border-primary)" }}
            >
              <div className="p-4 rounded-2xl bg-(--bg-secondary) border border-(--border-primary) shrink-0">
                {feature.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-(--text-primary) mb-2">{feature.title}</h3>
                <p className="text-(--text-tertiary) leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
