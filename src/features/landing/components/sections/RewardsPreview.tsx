import { motion } from "framer-motion";
import { Sparkles, ArrowUpCircle, Gift } from "lucide-react";

export default function RewardsPreview() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring" as const, stiffness: 200 } },
  };

  const tiers = [
    { num: 1, title: "Tier 1", points: "250+ XP", icon: <Sparkles size={20} className="text-gray-400" /> },
    { num: 3, title: "Tier 3", points: "1,500+ XP", icon: <ArrowUpCircle size={20} className="text-emerald-400" /> },
    { num: 5, title: "Tier 5", points: "4,000+ XP", icon: <Gift size={20} className="text-purple-400" /> },
  ];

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
      {/* Decorative gradient blob */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-[100px] opacity-20 pointer-events-none bg-purple-500" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full flex flex-col md:flex-row-reverse items-center gap-12 z-10 relative">
        {/* Right side text */}
        <motion.div 
          className="flex-1 space-y-6"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold" style={{ borderColor: "var(--border-primary)", color: "var(--text-secondary)", background: "var(--bg-secondary)" }}>
            <Gift size={14} className="text-purple-400" /> Progression System
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-(--text-primary)">
            Earn XP and unlock <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">rewards</span>
          </h2>
          <p className="text-lg leading-relaxed text-(--text-tertiary) max-w-lg">
            Every problem you solve earns you experience points. Progress through Byte Pass tiers to unlock exclusive badges, profile frames, and premium perks.
          </p>
        </motion.div>

        {/* Left side level cards */}
        <motion.div 
          className="flex-1 w-full max-w-md relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Connector line */}
          <div className="absolute left-8 top-10 bottom-10 w-0.5 bg-gradient-to-b from-gray-500/20 via-purple-500/50 to-pink-500/20" />

          <div className="space-y-6 relative z-10">
            {tiers.map((tier) => (
              <motion.div 
                key={tier.title}
                variants={itemVariants}
                whileHover={{ scale: 1.03, x: 10 }}
                className="flex items-center gap-6 p-4 rounded-2xl border bg-(--bg-secondary) shadow-sm cursor-default"
                style={{ borderColor: "var(--border-primary)" }}
              >
                <div className="w-16 h-16 rounded-full border flex flex-col items-center justify-center bg-(--bg-primary) shadow-inner shrink-0 relative" style={{ borderColor: "var(--border-primary)" }}>
                  <span className="text-[10px] text-(--text-tertiary) font-bold">TIER</span>
                  <span className="text-xl font-black text-(--text-primary)">{tier.num}</span>
                  <div className="absolute -right-2 -top-2 w-8 h-8 rounded-full border bg-(--bg-secondary) flex items-center justify-center" style={{ borderColor: "var(--border-primary)" }}>
                    {tier.icon}
                  </div>
                </div>
                
                <div>
                  <h3 className="font-bold text-lg text-(--text-primary)">{tier.title}</h3>
                  <p className="text-sm font-mono text-(--text-tertiary)">{tier.points}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
