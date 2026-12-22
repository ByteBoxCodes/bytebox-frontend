import { motion } from "framer-motion";
import { BadgeCheck, Check, X, Crown, Rocket, Sparkles, Gift } from "lucide-react";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";

interface PlanFeature {
  text: ReactNode;
  included: boolean;
  customIcon?: ReactNode;
  separator?: boolean;
}

interface Plan {
  name: string;
  price: string;
  period: string;
  icon: ReactNode;
  features: PlanFeature[];
  isPopular: boolean;
  buttonText: string;
}

const plans: Plan[] = [
  {
    name: "Basic",
    price: "Free",
    period: "",
    icon: null,
    features: [
      { text: "Access to standard coding problems", included: true },
      { text: "Standard milestones & basic rewards", included: true },
      { text: "Global Leaderboard participation", included: true },
      { text: "No bonus XP drops", included: false },
      { text: "No animated profile cosmetics", included: false }
    ],
    isPopular: false,
    buttonText: "Start Coding Free"
  },
  {
    name: "PRO",
    price: "₹99",
    period: "/ lifetime",
    icon: <Crown className="w-5 h-5 text-orange-500" />,
    features: [
      { text: <><strong className="text-(--text-primary)">Extra 10 XP</strong> on every question solved</>, included: true, customIcon: <Rocket className="w-3.5 h-3.5 text-orange-500" /> },
      { text: <><strong className="text-(--text-primary)">Verified badge</strong> next to your name</>, included: true, customIcon: <BadgeCheck className="w-3.5 h-3.5 text-orange-50 fill-orange-500" /> },
      { text: <>Exclusive <strong className="text-(--text-primary)">animated titles & frames</strong></>, included: true, customIcon: <Sparkles className="w-3.5 h-3.5 text-orange-500" /> },
      { text: <>Unlock all <strong className="text-(--text-primary)">Byte Pass PRO</strong> rewards</>, included: true, customIcon: <Gift className="w-3.5 h-3.5 text-orange-500" /> },
      { text: <span className="text-(--text-tertiary)">Plus everything in Basic</span>, included: true, customIcon: <Check className="w-4 h-4 text-emerald-500" />, separator: true }
    ],
    isPopular: true,
    buttonText: "Get Lifetime PRO — ₹99"
  }
];

export default function PricingPreview() {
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
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-[100%] blur-[120px] opacity-[0.03] pointer-events-none bg-amber-500" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 w-full relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-linear-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 text-amber-500 text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Unlock Your Potential
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-(--text-primary) mb-6">
            Choose Your <span className="text-amber-400">Journey</span>
          </h2>
          <p className="text-lg text-(--text-tertiary) max-w-xl mx-auto">
            Level up faster, collect legendary rewards, and stand out on the leaderboard.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.2, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className={`relative flex flex-col p-8 rounded-[2rem] border backdrop-blur-sm transition-all ${plan.isPopular ? 'bg-linear-to-b from-amber-500/5 to-(--bg-secondary)' : 'bg-(--bg-primary)'}`}
              style={{ 
                borderColor: plan.isPopular ? "rgba(251, 191, 36, 0.4)" : "var(--border-primary)",
                boxShadow: plan.isPopular ? "0 20px 40px -10px rgba(251, 191, 36, 0.15)" : "none"
              }}
            >
              {plan.isPopular && (
                <div className="absolute top-0 inset-x-0 h-1 bg-linear-to-r from-amber-400 via-orange-500 to-rose-500 rounded-t-[2rem]" />
              )}

              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-500 to-orange-400 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg shadow-orange-500/30 animate-pulse">
                  Lifetime Access
                </div>
              )}
              
              <div className="flex items-center gap-2 mb-2 mt-2">
                {plan.icon}
                <h3 className={`text-xl font-bold ${plan.isPopular ? 'text-amber-500' : 'text-(--text-primary)'}`}>{plan.name}</h3>
              </div>
              
              <div className="flex items-baseline gap-1.5 mb-8">
                <span className={`text-4xl font-black ${plan.isPopular ? 'bg-clip-text text-transparent bg-gradient-to-r from-amber-500 to-orange-500' : 'text-(--text-primary)'}`}>{plan.price}</span>
                {plan.period && <span className="text-sm font-bold text-(--text-tertiary)">{plan.period}</span>}
              </div>
              
              <ul className="space-y-4 mb-10 flex-1 text-sm font-medium">
                {plan.features.map((feature, i) => (
                  <li key={i} className={`flex items-start gap-3 ${feature.separator ? 'pt-2 mt-2 border-t border-amber-500/10' : ''}`}>
                    {feature.customIcon ? (
                      <div className="p-1 rounded-md bg-amber-500/20 shrink-0 mt-0.5">
                        {feature.customIcon}
                      </div>
                    ) : feature.included ? (
                      <Check className="w-5 h-5 text-emerald-500 shrink-0" />
                    ) : (
                      <X className="w-5 h-5 text-(--text-tertiary)/50 shrink-0" />
                    )}
                    <span className={!feature.included ? "text-(--text-tertiary) line-through" : plan.isPopular ? "text-(--text-secondary)" : "text-(--text-secondary)"}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>
              
              <div className="space-y-3 mt-auto">
                <Link
                  to="/pricing"
                  className={`w-full flex items-center justify-center py-3.5 px-4 rounded-xl font-bold transition-all ${
                    plan.isPopular 
                      ? 'bg-gradient-to-r from-amber-500 to-orange-400 text-white hover:opacity-90 shadow-lg shadow-orange-500/25 active:scale-[0.98]' 
                      : 'bg-(--bg-secondary) text-(--text-primary) border border-(--border-primary) hover:bg-(--border-primary)'
                  }`}
                >
                  {plan.buttonText}
                </Link>
                {plan.isPopular && (
                  <p className="text-center text-[11px] font-medium text-(--text-tertiary)">
                    One-time payment. No recurring charges.
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
