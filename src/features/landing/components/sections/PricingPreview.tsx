import { motion } from "framer-motion";
import {
  BadgeCheck,
  Check,
  Crown,
  Gift,
  Rocket,
  Sparkles,
  X,
} from "lucide-react";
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
  badge: string;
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
    badge: "Starter",
    price: "Free",
    period: "forever",
    icon: null,
    features: [
      { text: "Access to all coding problems", included: true },
      { text: "Free Byte Pass milestones & rewards", included: true },
      { text: "Global Leaderboard participation", included: true },
      { text: "Extra +10 XP per solved problem", included: false },
      { text: "Verified badge & animated cosmetics", included: false },
    ],
    isPopular: false,
    buttonText: "Start Coding Free",
  },
  {
    name: "PRO",
    badge: "Lifetime",
    price: "₹99",
    period: "/ lifetime",
    icon: <Crown className="w-4 h-4 text-orange-500" />,
    features: [
      {
        text: (
          <>
            <strong className="text-(--text-primary)">Extra +10 XP</strong> on
            every problem solved
          </>
        ),
        included: true,
        customIcon: <Rocket className="w-3.5 h-3.5 text-orange-500" />,
      },
      {
        text: (
          <>
            <strong className="text-(--text-primary)">Verified badge</strong>{" "}
            next to your name
          </>
        ),
        included: true,
        customIcon: (
          <BadgeCheck className="w-3.5 h-3.5 text-orange-50 fill-orange-500" />
        ),
      },
      {
        text: (
          <>
            Exclusive{" "}
            <strong className="text-(--text-primary)">
              animated titles &amp; avatar frames
            </strong>
          </>
        ),
        included: true,
        customIcon: <Sparkles className="w-3.5 h-3.5 text-orange-500" />,
      },
      {
        text: (
          <>
            Full{" "}
            <strong className="text-(--text-primary)">Byte Pass PRO</strong>{" "}
            track unlocked
          </>
        ),
        included: true,
        customIcon: <Gift className="w-3.5 h-3.5 text-orange-500" />,
      },
      {
        text: (
          <span className="text-(--text-tertiary)">
            Everything in Basic included
          </span>
        ),
        included: true,
        customIcon: <Check className="w-4 h-4 text-emerald-500" />,
        separator: true,
      },
    ],
    isPopular: true,
    buttonText: "Get Lifetime PRO — ₹99",
  },
];

export default function PricingPreview() {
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

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[360px] rounded-full blur-[120px] opacity-10 pointer-events-none bg-orange-500" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/25 text-orange-600 dark:text-orange-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Crown className="w-3.5 h-3.5" />
            ByteBox PRO
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-(--text-primary) mb-3">
            Simple,{" "}
            <span className="bg-clip-text text-transparent bg-linear-to-r from-amber-500 to-orange-500">
              Lifetime
            </span>{" "}
            Pricing
          </h2>
          <p className="text-sm sm:text-base text-(--text-tertiary) max-w-lg mx-auto">
            Pay once to unlock the Byte Pass PRO track, +10 bonus XP per solve,
            and your verified badge forever.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.12, duration: 0.45 }}
              whileHover={{ y: -4 }}
              className={`relative flex flex-col p-6 sm:p-7 rounded-2xl border overflow-hidden transition-all ${
                plan.isPopular
                  ? "border-orange-500/45 bg-(--bg-primary) shadow-lg shadow-orange-500/10"
                  : "border-(--border-primary) bg-(--bg-primary) shadow-sm"
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 inset-x-0 h-1 bg-linear-to-r from-amber-500 via-orange-500 to-amber-400" />
              )}

              <div className="flex items-center justify-between mb-3">
                <h3
                  className={`text-base font-bold flex items-center gap-1.5 ${
                    plan.isPopular
                      ? "text-orange-500"
                      : "text-(--text-primary)"
                  }`}
                >
                  {plan.icon}
                  {plan.name}
                </h3>
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                    plan.isPopular
                      ? "bg-orange-500/15 border border-orange-500/30 text-orange-500"
                      : "bg-(--bg-secondary) border border-(--border-primary) text-(--text-tertiary)"
                  }`}
                >
                  {plan.badge}
                </span>
              </div>

              <div className="flex items-baseline gap-1.5 pb-5 mb-5 border-b border-(--border-primary)">
                <span
                  className={`text-3xl font-black tracking-tight tabular-nums ${
                    plan.isPopular
                      ? "bg-clip-text text-transparent bg-linear-to-r from-amber-400 to-orange-500"
                      : "text-(--text-primary)"
                  }`}
                >
                  {plan.price}
                </span>
                <span className="text-xs font-semibold text-(--text-tertiary)">
                  {plan.period}
                </span>
              </div>

              <ul className="space-y-3 mb-6 flex-1 text-xs sm:text-[13px]">
                {plan.features.map((feature, i) => (
                  <li
                    key={i}
                    className={`flex items-center gap-2.5 ${
                      feature.separator
                        ? "pt-3 border-t border-(--border-primary)"
                        : ""
                    }`}
                  >
                    {feature.customIcon ? (
                      <span className="w-5 h-5 rounded-md bg-orange-500/12 flex items-center justify-center shrink-0">
                        {feature.customIcon}
                      </span>
                    ) : feature.included ? (
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : (
                      <X className="w-4 h-4 text-(--text-tertiary)/50 shrink-0" />
                    )}
                    <span
                      className={
                        !feature.included
                          ? "text-(--text-tertiary)/65 line-through"
                          : "text-(--text-secondary)"
                      }
                    >
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="space-y-2 mt-auto">
                <Link
                  to={plan.isPopular ? "/pricing" : "/problems"}
                  className={`w-full flex items-center justify-center py-2.5 px-4 rounded-xl text-xs font-bold transition-all ${
                    plan.isPopular
                      ? "bg-linear-to-r from-amber-500 to-orange-500 text-white hover:opacity-95 shadow-sm"
                      : "bg-(--bg-secondary) text-(--text-primary) border border-(--border-primary) hover:border-orange-500/40"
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
