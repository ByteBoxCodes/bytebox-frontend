import { motion } from "framer-motion";
import { Trophy, Medal, Star } from "lucide-react";

const mockLeaderboard = [
  { id: 1, name: "Alex Chen", score: 2840, role: "Pro", avatar: "https://i.pravatar.cc/150?u=alex" },
  { id: 2, name: "Sarah Williams", score: 2750, role: "Elite", avatar: "https://i.pravatar.cc/150?u=sarah" },
  { id: 3, name: "David Kim", score: 2610, role: "Master", avatar: "https://i.pravatar.cc/150?u=david" },
  { id: 4, name: "Elena Rossi", score: 2490, role: "Pro", avatar: "https://i.pravatar.cc/150?u=elena" },
  { id: 5, name: "James Holden", score: 2340, role: "Advanced", avatar: "https://i.pravatar.cc/150?u=james" },
];

export default function LeaderboardPreview() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } },
  };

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
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[120px] opacity-10 pointer-events-none" style={{ background: "var(--btn-primary-bg)" }} />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full flex flex-col md:flex-row items-center gap-12 z-10 relative">
        {/* Left side text */}
        <motion.div 
          className="flex-1 space-y-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold" style={{ borderColor: "var(--border-primary)", color: "var(--text-secondary)", background: "var(--bg-secondary)" }}>
            <Trophy size={14} className="text-yellow-500" /> Global Rankings
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-(--text-primary)">
            Compete on the <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">Leaderboard</span>
          </h2>
          <p className="text-lg leading-relaxed text-(--text-tertiary) max-w-lg">
            Solve challenges faster and more efficiently than others to climb the ranks. Show off your skills and earn your place among top developers worldwide.
          </p>
        </motion.div>

        {/* Right side mock leaderboard */}
        <motion.div 
          className="flex-1 w-full max-w-md rounded-2xl border p-6 relative overflow-hidden backdrop-blur-md"
          style={{ background: "var(--bg-secondary)", borderColor: "var(--border-primary)" }}
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
          
          <div className="space-y-4 relative z-10">
            {mockLeaderboard.map((user, idx) => (
              <motion.div 
                key={user.id}
                variants={itemVariants}
                whileHover={{ scale: 1.02, x: 5 }}
                className="flex items-center justify-between p-3 rounded-xl border bg-(--bg-primary) shadow-sm transition-all cursor-default"
                style={{ borderColor: "var(--border-primary)" }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-6 text-center font-bold text-(--text-tertiary)">
                    {idx === 0 ? <Medal size={20} className="text-yellow-500 mx-auto" /> : 
                     idx === 1 ? <Medal size={20} className="text-gray-400 mx-auto" /> : 
                     idx === 2 ? <Medal size={20} className="text-amber-600 mx-auto" /> : 
                     `#${idx + 1}`}
                  </div>
                  <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full border border-(--border-primary)" />
                  <div>
                    <div className="font-semibold text-sm text-(--text-primary)">{user.name}</div>
                    <div className="text-xs text-(--text-tertiary)">{user.role}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-sm font-bold text-(--text-secondary)">
                  {user.score} <Star size={12} className="text-yellow-500" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
