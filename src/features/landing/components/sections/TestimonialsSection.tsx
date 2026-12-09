import { motion } from "framer-motion";
import { MessageSquareQuote } from "lucide-react";

const testimonials = [
  {
    name: "Alex",
    role: "Software Engineer at Google",
    content: "ByteBox completely changed how I prepare for interviews. The multi-language support and real-time execution are unmatched.",
    avatar: "https://i.pravatar.cc/150?img=11"
  },
  {
    name: "Samantha",
    role: "Computer Science Student",
    content: "The leaderboard keeps me motivated! I love seeing my progress and competing with my friends on weekend coding challenges.",
    avatar: "https://i.pravatar.cc/150?img=9"
  },
  {
    name: "Marcus",
    role: "Self-Taught Developer",
    content: "I went from zero coding knowledge to landing my first job in 6 months using the structured problem sets here.",
    avatar: "https://i.pravatar.cc/150?img=12"
  },
  {
    name: "Jin",
    role: "Senior Backend Dev",
    content: "The advanced algorithms section is genuinely challenging. It's a great place to keep your skills sharp.",
    avatar: "https://i.pravatar.cc/150?img=33"
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 relative overflow-hidden flex justify-center w-full" style={{ background: "var(--bg-secondary)" }}>
      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, var(--text-secondary) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          opacity: 0.05,
        }}
      />
      {/* Background radial gradient */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(circle at center, var(--bg-primary) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold mb-6" style={{ borderColor: "var(--border-primary)", color: "var(--text-secondary)", background: "var(--bg-primary)" }}>
            <MessageSquareQuote size={14} className="text-purple-400" /> Wall of Love
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-(--text-primary) mb-6">
            Loved by <span className="text-purple-400">developers</span>
          </h2>
          <p className="text-lg text-(--text-tertiary) max-w-xl mx-auto">
            Don't just take our word for it. Here is what the community has to say about their experience on ByteBox.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.15, duration: 0.5 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="flex flex-col p-6 rounded-3xl border bg-(--bg-primary) shadow-sm cursor-default"
              style={{ borderColor: "var(--border-primary)" }}
            >
              <div className="flex items-center gap-3 mb-4">
                <img src={testimonial.avatar} alt={testimonial.name} className="w-10 h-10 rounded-full bg-(--bg-secondary) border border-(--border-primary)" />
                <div>
                  <div className="font-bold text-sm text-(--text-primary)">{testimonial.name}</div>
                  <div className="text-xs text-(--text-tertiary)">{testimonial.role}</div>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-(--text-secondary) italic">
                "{testimonial.content}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
