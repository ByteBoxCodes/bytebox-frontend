import { motion } from "framer-motion";
import { ArrowRight, MessageSquareQuote } from "lucide-react";
import { Link } from "react-router-dom";

const testimonials = [
  {
    name: "Alex",
    role: "Software Engineer",
    content:
      "The sequential Language Mastery map kept me focused step by step without getting overwhelmed. Instant judge feedback makes practice feel effortless.",
    avatar: "https://i.pravatar.cc/150?img=11",
  },
  {
    name: "Samantha",
    role: "Computer Science Student",
    content:
      "Climbing the Byte Pass levels and seeing my rank rise on the Leaderboard makes daily coding genuinely addictive.",
    avatar: "https://i.pravatar.cc/150?img=9",
  },
  {
    name: "Marcus",
    role: "Backend Developer",
    content:
      "The isolated multi-language judge gives instant per-test-case feedback, and Streak Restores saved my 30-day streak during exam week.",
    avatar: "https://i.pravatar.cc/150?img=12",
  },
  {
    name: "Jin",
    role: "Competitive Programmer",
    content:
      "Earned enough Byte Coins from quests and Byte Pass to redeem a ₹99 Google Play code—plus the animated titles look super clean on my profile.",
    avatar: "https://i.pravatar.cc/150?img=33",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      className="py-20 sm:py-24 relative overflow-hidden w-full border-t border-(--border-primary)"
      style={{ background: "var(--bg-secondary)" }}
    >
      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--text-secondary) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          opacity: 0.05,
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange-500/25 bg-orange-500/10 text-orange-600 dark:text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            Community
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-(--text-primary) mb-3">
            Loved by{" "}
            <span className="bg-clip-text text-transparent bg-linear-to-r from-orange-500 to-amber-500">
              builders
            </span>
          </h2>
          <p className="text-sm sm:text-base text-(--text-tertiary) max-w-xl mx-auto">
            See how learners and developers use ByteBox every day to level up
            and earn rewards.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 w-full mb-14">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.08, duration: 0.45 }}
              whileHover={{ y: -4 }}
              className="flex flex-col justify-between p-5 rounded-2xl border border-(--border-primary) bg-(--bg-primary) shadow-sm"
            >
              <p className="text-xs sm:text-sm leading-relaxed text-(--text-secondary) mb-5">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-3 border-t border-(--border-primary)">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-9 h-9 rounded-full bg-(--bg-secondary) border border-(--border-primary) object-cover"
                />
                <div>
                  <div className="font-bold text-xs sm:text-sm text-(--text-primary)">
                    {testimonial.name}
                  </div>
                  <div className="text-[11px] text-(--text-tertiary)">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Clean Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="w-full rounded-2xl border border-orange-500/30 bg-(--bg-primary) p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-sm"
        >
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-(--text-primary)">
              Ready to start your coding streak?
            </h3>
            <p className="text-xs sm:text-sm text-(--text-tertiary) mt-1">
              Begin Level 1 in Language Mastery, unlock Byte Pass milestones,
              and earn Byte Coins today.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/problems"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-linear-to-r from-orange-500 to-amber-500 text-white text-xs sm:text-sm font-bold shadow-md shadow-orange-500/20 hover:opacity-95 transition-opacity"
            >
              Start Coding Free
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
