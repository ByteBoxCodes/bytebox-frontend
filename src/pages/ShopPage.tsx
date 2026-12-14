import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Check,
  Coins,
  Copy,
  Crown,
  Gift,
  History,
  Lock,
  Package,
  Search,
  Shirt,
  ShoppingBag,
  Sparkles,
  Tag,
  Ticket,
} from "lucide-react";
import { toast } from "sonner";

import { useGetHeaderProfile } from "@/hooks/useGetHeaderProfile";
import { isAuthenticated } from "@/utils/isAuthenticated";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type ShopCategory = "ALL" | "GIFT_CARD" | "COUPON" | "SWAG" | "PERK";
type SortOption = "featured" | "price-asc" | "price-desc";
type ActiveTab = "catalog" | "history";

interface ShopItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: Exclude<ShopCategory, "ALL">;
  cost: number;
  badge?: string;
  accent: string;
  deliveryType: "Instant Code" | "Shipping" | "Account Perk";
}

interface RedeemedRecord {
  id: string;
  itemId: string;
  title: string;
  cost: number;
  category: Exclude<ShopCategory, "ALL">;
  redeemedAt: string;
  code?: string;
  status: "Code Ready" | "Processing" | "Activated";
}

const SHOP_ITEMS: ShopItem[] = [
  {
    id: "amazon-500",
    title: "Amazon Gift Card ₹500",
    subtitle: "Amazon Pay e-Voucher",
    description:
      "Redeem for ₹500 Amazon Pay balance usable across electronics, books, and everyday essentials.",
    category: "GIFT_CARD",
    cost: 1500,
    badge: "Popular",
    accent: "from-amber-500 to-orange-500",
    deliveryType: "Instant Code",
  },
  {
    id: "amazon-1000",
    title: "Amazon Gift Card ₹1,000",
    subtitle: "Amazon Pay e-Voucher",
    description:
      "High-value ₹1,000 Amazon gift voucher delivered directly to your redemptions.",
    category: "GIFT_CARD",
    cost: 2800,
    badge: "Best Value",
    accent: "from-orange-500 to-rose-500",
    deliveryType: "Instant Code",
  },
  {
    id: "flipkart-500",
    title: "Flipkart e-Gift Voucher ₹500",
    subtitle: "Digital Gift Card",
    description:
      "Instant ₹500 Flipkart gift card for gadgets, accessories, and coding books.",
    category: "GIFT_CARD",
    cost: 1500,
    accent: "from-blue-500 to-indigo-500",
    deliveryType: "Instant Code",
  },
  {
    id: "steam-500",
    title: "Steam Wallet Code ₹500",
    subtitle: "Gaming Digital Code",
    description:
      "Top up your Steam wallet with ₹500 using your hard-earned Byte Coins.",
    category: "GIFT_CARD",
    cost: 1600,
    accent: "from-sky-500 to-blue-600",
    deliveryType: "Instant Code",
  },
  {
    id: "pro-50-coupon",
    title: "ByteBox PRO — 50% Off",
    subtitle: "1-Month Discount Coupon",
    description:
      "Get 50% off your next ByteBox PRO monthly subscription and unlock +10 bonus XP per solve.",
    category: "COUPON",
    cost: 400,
    badge: "Hot",
    accent: "from-amber-400 to-orange-500",
    deliveryType: "Instant Code",
  },
  {
    id: "food-treat-250",
    title: "Food Delivery Coupon ₹250",
    subtitle: "Late-Night Coding Fuel",
    description:
      "₹250 discount voucher valid on partner food delivery orders during coding marathons.",
    category: "COUPON",
    cost: 750,
    accent: "from-rose-500 to-pink-500",
    deliveryType: "Instant Code",
  },
  {
    id: "course-400",
    title: "Tech Course Discount ₹400",
    subtitle: "Learning Partner Voucher",
    description:
      "Save ₹400 on select system design, DSA, and backend engineering courses.",
    category: "COUPON",
    cost: 900,
    accent: "from-violet-500 to-purple-600",
    deliveryType: "Instant Code",
  },
  {
    id: "bytebox-tshirt",
    title: "ByteBox Developer Tee",
    subtitle: "Limited Edition Cotton Tee",
    description:
      "Heavyweight 240 GSM black developer t-shirt with minimalist ByteBox <codes/> print.",
    category: "SWAG",
    cost: 3200,
    badge: "Limited",
    accent: "from-zinc-600 to-zinc-800",
    deliveryType: "Shipping",
  },
  {
    id: "bytebox-stickers",
    title: "ByteBox Sticker & Decal Pack",
    subtitle: "Die-Cut Matte Vinyl (8 pcs)",
    description:
      "Waterproof die-cut developer stickers for your laptop, bottle, and mechanical keyboard.",
    category: "SWAG",
    cost: 600,
    accent: "from-emerald-500 to-teal-500",
    deliveryType: "Shipping",
  },
  {
    id: "desk-mat",
    title: "Algorithmic Desk Mat",
    subtitle: "900×400mm Stitched Edge",
    description:
      "Smooth micro-weave desk mat featuring Big-O complexity cheat-sheet accents.",
    category: "SWAG",
    cost: 2400,
    accent: "from-indigo-500 to-cyan-500",
    deliveryType: "Shipping",
  },
  {
    id: "pro-pass-1m",
    title: "1 Month ByteBox PRO Pass",
    subtitle: "Full PRO Membership",
    description:
      "Unlock all Byte Pass PRO rewards, animated frames, and extra XP on every solved problem.",
    category: "PERK",
    cost: 1200,
    badge: "PRO",
    accent: "from-amber-500 to-yellow-500",
    deliveryType: "Account Perk",
  },
  {
    id: "streak-shield",
    title: "Streak Freeze Shield (2×)",
    subtitle: "Streak Protection",
    description:
      "Protect your daily coding streak automatically if you miss a day.",
    category: "PERK",
    cost: 350,
    accent: "from-orange-500 to-red-500",
    deliveryType: "Account Perk",
  },
];

const CATEGORIES: { key: ShopCategory; label: string }[] = [
  { key: "ALL", label: "All Rewards" },
  { key: "GIFT_CARD", label: "Gift Cards" },
  { key: "COUPON", label: "Coupons" },
  { key: "SWAG", label: "Swag & Gear" },
  { key: "PERK", label: "Platform Perks" },
];

const STORAGE_KEY_PREFIX = "bytebox_shop_redemptions_";

function getCategoryIcon(category: ShopItem["category"]) {
  switch (category) {
    case "GIFT_CARD":
      return Gift;
    case "COUPON":
      return Tag;
    case "SWAG":
      return Shirt;
    case "PERK":
      return Crown;
  }
}

function generateSampleCode(itemId: string) {
  const prefix = itemId.slice(0, 4).toUpperCase().replace(/[^A-Z0-9]/g, "X");
  const rand = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `BB-${prefix}-${rand}`;
}

export default function ShopPage() {
  const isAuth = isAuthenticated();
  const { data: profileData } = useGetHeaderProfile();
  const token = localStorage.getItem("token");
  const currentUser = token ? (profileData?.data ?? profileData) : null;

  const storageKey = `${STORAGE_KEY_PREFIX}${currentUser?.username || "guest"}`;

  const [redemptions, setRedemptions] = useState<RedeemedRecord[]>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? (JSON.parse(saved) as RedeemedRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [category, setCategory] = useState<ShopCategory>("ALL");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<ActiveTab>("catalog");
  const [selectedItem, setSelectedItem] = useState<ShopItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const earnedCoins: number =
    currentUser?.byteCoins ?? currentUser?.points ?? 0;
  const spentCoins = redemptions.reduce((sum, r) => sum + r.cost, 0);
  const availableCoins = Math.max(0, earnedCoins - spentCoins);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = SHOP_ITEMS.filter((item) => {
      if (category !== "ALL" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.cost - b.cost);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.cost - a.cost);
    }
    return list;
  }, [category, sortBy, searchQuery]);

  const handleConfirmRedeem = () => {
    if (!selectedItem) return;
    if (!isAuth) {
      toast.error("Please login to redeem rewards.");
      return;
    }
    if (availableCoins < selectedItem.cost) {
      toast.error("Not enough Byte Coins for this reward.");
      return;
    }

    const status: RedeemedRecord["status"] =
      selectedItem.deliveryType === "Instant Code"
        ? "Code Ready"
        : selectedItem.deliveryType === "Account Perk"
          ? "Activated"
          : "Processing";

    const newRecord: RedeemedRecord = {
      id: `${selectedItem.id}-${Date.now()}`,
      itemId: selectedItem.id,
      title: selectedItem.title,
      cost: selectedItem.cost,
      category: selectedItem.category,
      redeemedAt: new Date().toISOString(),
      code:
        selectedItem.deliveryType === "Instant Code"
          ? generateSampleCode(selectedItem.id)
          : undefined,
      status,
    };

    const updated = [newRecord, ...redemptions];
    setRedemptions(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));

    toast.success(`Redeemed ${selectedItem.title}!`);
    setSelectedItem(null);
    setActiveTab("history");
  };

  const handleCopyCode = (record: RedeemedRecord) => {
    if (!record.code) return;
    navigator.clipboard.writeText(record.code);
    setCopiedId(record.id);
    toast.success("Voucher code copied!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="relative h-full min-h-0 overflow-y-auto bg-(--bg-secondary) transition-colors duration-200">
      {/* Ambient Shop Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px]
                   bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.14),transparent_65%)]
                   dark:bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.18),transparent_62%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Top Shop Header & Byte Coins Balance Card */}
        <div className="rounded-2xl border border-border dark:border-white/10 bg-card/90 dark:bg-[#161619]/90 backdrop-blur-md p-5 sm:p-6 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-linear-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center shrink-0 shadow-lg shadow-orange-500/25">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h1 className="text-xl sm:text-2xl font-black tracking-tight text-foreground">
                    ByteBox Shop
                  </h1>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-500/12 border border-amber-500/30 text-amber-600 dark:text-amber-300">
                    <Sparkles className="w-3 h-3" />
                    Rewards Store
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-xl">
                  Spend your earned Byte Coins on gift cards, discount coupons,
                  developer swag, and exclusive platform perks.
                </p>
              </div>
            </div>

            {/* Byte Coins Wallet Pill */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30">
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-500">
                  <Coins className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    Byte Coins Balance
                  </p>
                  <p className="text-lg font-black text-amber-600 dark:text-amber-300 tabular-nums leading-tight">
                    {isAuth ? availableCoins.toLocaleString() : "—"}
                    {isAuth && (
                      <span className="text-xs font-semibold ml-1 opacity-80">
                        BC
                      </span>
                    )}
                  </p>
                </div>
              </div>

              {!isAuth && (
                <Link
                  to="/login"
                  className="px-4 py-2.5 rounded-xl bg-orange-500 text-white text-xs sm:text-sm font-bold shadow-md shadow-orange-500/20 hover:bg-orange-600 transition-colors"
                >
                  Login to Redeem
                </Link>
              )}
            </div>
          </div>

          {/* Storefront Tabs + Filters */}
          <div className="mt-5 pt-4 border-t border-border/60 dark:border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="inline-flex items-center p-1 rounded-xl bg-muted/70 dark:bg-white/[0.04] border border-border/60 dark:border-white/[0.06] w-max">
              <button
                type="button"
                onClick={() => setActiveTab("catalog")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "catalog"
                    ? "bg-orange-500 text-white shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                Catalog ({SHOP_ITEMS.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("history")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "history"
                    ? "bg-orange-500 text-white shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <History className="w-3.5 h-3.5" />
                My Redemptions ({redemptions.length})
              </button>
            </div>

            {activeTab === "catalog" && (
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative flex items-center">
                  <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search rewards..."
                    aria-label="Search shop rewards"
                    className="h-8 w-44 sm:w-52 pl-8 pr-3 rounded-xl text-xs bg-muted/70 dark:bg-white/[0.04] border border-border/60 dark:border-white/[0.08] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-orange-500/60"
                  />
                </div>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Sort shop items"
                  className="h-8 px-3 rounded-xl text-xs font-medium bg-muted/70 dark:bg-white/[0.04] border border-border/60 dark:border-white/[0.08] text-foreground focus:outline-none focus:ring-1 focus:ring-orange-500/60 cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Coins: Low to High</option>
                  <option value="price-desc">Coins: High to Low</option>
                </select>
              </div>
            )}
          </div>
        </div>

        {activeTab === "catalog" ? (
          <>
            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setCategory(cat.key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                    category === cat.key
                      ? "bg-orange-500 text-white border-orange-500 shadow-sm"
                      : "bg-card/80 dark:bg-white/[0.03] border-border dark:border-white/10 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Shop Items Grid */}
            {filteredItems.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border dark:border-white/15 py-16 text-center">
                <Package className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm font-medium text-muted-foreground">
                  No rewards match your search.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pb-8">
                {filteredItems.map((item, idx) => {
                  const Icon = getCategoryIcon(item.category);
                  const canAfford = isAuth && availableCoins >= item.cost;

                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.25) }}
                      className="group relative flex flex-col rounded-2xl border border-border dark:border-white/10 bg-card/90 dark:bg-[#17171b]/95 overflow-hidden shadow-md hover:shadow-xl hover:border-orange-500/40 transition-all duration-200"
                    >
                      {/* Visual Card Banner */}
                      <div
                        className={`relative h-28 p-4 flex items-end justify-between bg-linear-to-br ${item.accent}`}
                      >
                        <div className="absolute inset-0 bg-black/15" />
                        <div className="relative z-10 w-11 h-11 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-lg">
                          <Icon className="w-5 h-5" />
                        </div>

                        <div className="relative z-10 flex items-center gap-1.5">
                          {item.badge && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-black/40 text-white backdrop-blur-xs border border-white/20">
                              {item.badge}
                            </span>
                          )}
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 text-white backdrop-blur-xs">
                            {item.deliveryType}
                          </span>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="flex-1 flex flex-col p-4 sm:p-5">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                          {item.subtitle}
                        </p>
                        <h3 className="text-base font-bold text-foreground mt-0.5">
                          {item.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2 flex-1">
                          {item.description}
                        </p>

                        {/* Price + Redeem CTA */}
                        <div className="mt-4 pt-3.5 border-t border-border/60 dark:border-white/[0.06] flex items-center justify-between gap-3">
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-600 dark:text-amber-300 font-black text-sm tabular-nums">
                            <Coins className="w-3.5 h-3.5" />
                            <span>{item.cost.toLocaleString()}</span>
                            <span className="text-[10px] font-bold opacity-80">
                              BC
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => setSelectedItem(item)}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                              !isAuth
                                ? "bg-muted text-foreground hover:bg-muted/80"
                                : canAfford
                                  ? "bg-linear-to-r from-orange-500 to-amber-500 text-white shadow-sm shadow-orange-500/25 hover:opacity-95"
                                  : "bg-muted/80 text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {isAuth && !canAfford && (
                              <Lock className="w-3 h-3" />
                            )}
                            <span>Redeem</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          /* My Redemptions History */
          <div className="rounded-2xl border border-border dark:border-white/10 bg-card/90 dark:bg-[#17171b]/95 overflow-hidden shadow-lg mb-8">
            {redemptions.length === 0 ? (
              <div className="py-16 px-4 text-center">
                <Ticket className="w-9 h-9 text-muted-foreground mx-auto mb-2.5 opacity-70" />
                <p className="text-sm font-semibold text-foreground">
                  No redemptions yet
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Solve problems to earn Byte Coins and redeem gift cards or
                  coupons from the catalog.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab("catalog")}
                  className="mt-4 px-4 py-2 rounded-xl bg-orange-500 text-white text-xs font-bold hover:bg-orange-600 transition-colors cursor-pointer"
                >
                  Browse Rewards
                </button>
              </div>
            ) : (
              <div className="divide-y divide-border/60 dark:divide-white/[0.06]">
                {redemptions.map((record) => (
                  <div
                    key={record.id}
                    className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-sm font-bold text-foreground">
                          {record.title}
                        </h3>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                            record.status === "Code Ready" ||
                            record.status === "Activated"
                              ? "bg-emerald-500/10 border-emerald-500/25 text-emerald-600 dark:text-emerald-400"
                              : "bg-amber-500/10 border-amber-500/25 text-amber-600 dark:text-amber-300"
                          }`}
                        >
                          {record.status}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Redeemed on{" "}
                        {new Date(record.redeemedAt).toLocaleDateString()} •{" "}
                        {record.cost.toLocaleString()} Byte Coins
                      </p>
                    </div>

                    {record.code && (
                      <div className="flex items-center gap-2">
                        <code className="px-3 py-1.5 rounded-lg bg-muted dark:bg-white/[0.06] border border-border dark:border-white/10 text-xs font-mono font-bold text-foreground">
                          {record.code}
                        </code>
                        <button
                          type="button"
                          onClick={() => handleCopyCode(record)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-orange-500/12 border border-orange-500/25 text-orange-600 dark:text-orange-400 text-xs font-semibold hover:bg-orange-500/20 transition-colors cursor-pointer"
                        >
                          {copiedId === record.id ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Redemption Confirmation Dialog */}
      <Dialog
        open={Boolean(selectedItem)}
        onOpenChange={(open) => {
          if (!open) setSelectedItem(null);
        }}
      >
        {selectedItem && (
          <DialogContent className="sm:max-w-md rounded-2xl border border-border bg-card">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Coins className="w-5 h-5 text-amber-500" />
                Confirm Redemption
              </DialogTitle>
              <DialogDescription>
                Review your Byte Coins balance before redeeming this reward.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-3 py-2">
              <div className="p-3.5 rounded-xl bg-muted/50 dark:bg-white/[0.04] border border-border dark:border-white/10">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {selectedItem.subtitle}
                </p>
                <p className="text-sm font-bold text-foreground mt-0.5">
                  {selectedItem.title}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {selectedItem.description}
                </p>
              </div>

              <div className="space-y-1.5 text-xs px-1">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Current Balance</span>
                  <span className="font-bold text-foreground tabular-nums">
                    {isAuth ? `${availableCoins.toLocaleString()} BC` : "Not logged in"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reward Cost</span>
                  <span className="font-bold text-amber-500 tabular-nums">
                    -{selectedItem.cost.toLocaleString()} BC
                  </span>
                </div>
                {isAuth && (
                  <div className="flex justify-between pt-1.5 border-t border-border/60">
                    <span className="font-semibold text-foreground">
                      Remaining After Redeem
                    </span>
                    <span
                      className={`font-black tabular-nums ${
                        availableCoins >= selectedItem.cost
                          ? "text-emerald-500"
                          : "text-rose-500"
                      }`}
                    >
                      {availableCoins >= selectedItem.cost
                        ? `${(availableCoins - selectedItem.cost).toLocaleString()} BC`
                        : `Need ${(selectedItem.cost - availableCoins).toLocaleString()} more BC`}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <DialogFooter className="gap-2">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold border border-border text-muted-foreground hover:text-foreground cursor-pointer"
              >
                Cancel
              </button>

              {!isAuth ? (
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-orange-500 text-white hover:bg-orange-600 transition-colors"
                >
                  Login to Redeem
                </Link>
              ) : (
                <button
                  type="button"
                  disabled={availableCoins < selectedItem.cost}
                  onClick={handleConfirmRedeem}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-linear-to-r from-orange-500 to-amber-500 text-white disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  Redeem for {selectedItem.cost.toLocaleString()} BC
                </button>
              )}
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
