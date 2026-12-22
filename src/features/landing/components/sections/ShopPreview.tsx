import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Coins,
  ShoppingBag,
  Sparkles,
  Ticket,
  Zap,
} from "lucide-react";
import googlePlayCardImg from "@/assets/shop/google-play-card.jpg";
import { RoyalGoldAvatarFrame } from "@/features/rewards/components/ExtraCollectibles";
import { BinaryTitanIcon } from "@/features/rewards/components/LeetCodeStyleBadges";
import StreakRestoreIcon from "@/features/rewards/components/StreakRestoreIcon";

const shopCards = [
  {
    id: "binary-titan",
    title: "Binary Titan Crest",
    subtitle: "Exclusive Animated Badge",
    cost: 280,
    tag: "Badge",
    Preview: BinaryTitanIcon,
    scaleClass: "scale-[0.75]",
  },
  {
    id: "royal-gold-frame",
    title: "Royal Gold Frame",
    subtitle: "Animated Avatar Ring",
    cost: 620,
    tag: "Frame",
    Preview: RoyalGoldAvatarFrame,
    scaleClass: "scale-[0.92]",
  },
  {
    id: "streak-restore",
    title: "Streak Restore",
    subtitle: "One-Time Recovery",
    cost: 70,
    tag: "Perk",
    Preview: StreakRestoreIcon,
    scaleClass: "scale-[0.82]",
  },
];

export default function ShopPreview() {
  return (
    <section
      className="py-16 sm:py-20 relative overflow-hidden w-full border-t border-(--border-primary)"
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

      {/* Ambient amber glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full bg-amber-500/10 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-10"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
              <ShoppingBag className="w-3.5 h-3.5" />
              ByteBox Shop
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-(--text-primary) leading-[1.12]">
              Turn Byte Coins into{" "}
              <span className="bg-clip-text text-transparent bg-linear-to-r from-amber-500 to-orange-500">
                real rewards
              </span>
            </h2>
            <p className="text-sm sm:text-base text-(--text-tertiary) mt-2.5 leading-relaxed">
              Earn Byte Coins from coding quests and Byte Pass levels, then
              redeem them for a{" "}
              <span className="font-semibold text-(--text-primary)">
                ₹99 Google Play redeem code
              </span>
              , Streak Restores, and exclusive shop cosmetics.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-(--bg-primary) border border-(--border-primary) text-(--text-primary) text-xs sm:text-sm font-bold hover:border-amber-500/50 transition-colors shrink-0 w-max"
          >
            <Coins className="w-4 h-4 text-amber-500" />
            Visit Shop
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Compact Shop Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Featured Card: ₹99 Google Play Redeem Code */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            whileHover={{ y: -3 }}
            className="lg:col-span-5 rounded-2xl border border-amber-500/35 bg-(--bg-primary) overflow-hidden shadow-md shadow-amber-500/5 flex flex-col justify-between group"
          >
            <div className="relative h-44 sm:h-48 overflow-hidden bg-zinc-950">
              <img
                src={googlePlayCardImg}
                alt="Google Play Redeem Code ₹99"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                <Zap className="w-3 h-3 fill-current" />
                Instant Code
              </div>
              <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-white">
                <div>
                  <div className="text-[11px] font-semibold text-white/80">
                    Google Play e-Voucher
                  </div>
                  <div className="text-lg sm:text-xl font-black tracking-tight">
                    ₹99 Redeem Code
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/15 text-amber-300 text-xs font-extrabold tabular-nums">
                  <Coins className="w-3.5 h-3.5" />
                  1,000 BC
                </span>
              </div>
            </div>

            <div className="p-4 flex items-center justify-between gap-3">
              <div className="space-y-0.5 min-w-0">
                <div className="flex items-center gap-1.5 text-xs font-bold text-(--text-primary)">
                  <Ticket className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                  <span className="truncate">
                    Redeem straight from Byte Coins
                  </span>
                </div>
                <p className="text-[11px] text-(--text-tertiary) line-clamp-2">
                  Delivered to your Redemption History with one-click code copy.
                </p>
              </div>
              <Link
                to="/shop"
                className="shrink-0 px-3.5 py-2 rounded-xl bg-linear-to-r from-amber-500 to-orange-500 text-white text-xs font-bold hover:opacity-95 transition-opacity"
              >
                Redeem
              </Link>
            </div>
          </motion.div>

          {/* Other Shop Items */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {shopCards.map((item, idx) => {
              const Preview = item.Preview;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: 0.07 * idx, duration: 0.4 }}
                  whileHover={{ y: -3 }}
                  className="rounded-2xl border border-(--border-primary) bg-(--bg-primary) p-4 flex flex-col justify-between gap-3 shadow-sm hover:border-orange-500/35 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-(--bg-secondary) border border-(--border-primary) text-(--text-secondary)">
                      {item.tag}
                    </span>
                    <Sparkles className="w-3.5 h-3.5 text-amber-500/80" />
                  </div>

                  <div className="h-24 rounded-xl bg-(--bg-secondary) border border-(--border-primary) flex items-center justify-center overflow-hidden">
                    <div
                      className={`flex items-center justify-center ${item.scaleClass}`}
                    >
                      <Preview />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-(--text-primary) leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-(--text-tertiary) mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-(--border-primary) flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-500 tabular-nums">
                      <Coins className="w-3.5 h-3.5" />
                      {item.cost} BC
                    </span>
                    <Link
                      to="/shop"
                      className="text-xs font-bold text-(--text-primary) hover:text-orange-500 transition-colors"
                    >
                      View →
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
