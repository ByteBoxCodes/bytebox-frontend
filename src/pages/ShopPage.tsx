import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Check,
  Coins,
  Copy,
  History,
  Info,
  Lock,
  Package,
  Search,
  ShoppingBag,
  Ticket,
} from "lucide-react";
import { toast } from "sonner";

import giftCardImg from "@/assets/shop/gift-card.jpg";
import couponVoucherImg from "@/assets/shop/coupon-voucher.jpg";
import devTeeImg from "@/assets/shop/dev-tee.jpg";
import deskMatImg from "@/assets/shop/desk-mat.jpg";
import stickersImg from "@/assets/shop/stickers.jpg";
import proPassImg from "@/assets/shop/pro-pass.jpg";

import { RoyalGoldAvatarFrame } from "@/features/rewards/components/ExtraCollectibles";
import { BinaryTitanIcon } from "@/features/rewards/components/LeetCodeStyleBadges";
import { useGetHeaderProfile } from "@/hooks/useGetHeaderProfile";
import {
  useGetMyRewards,
  useMyShopData,
  useRedeemShopItem,
} from "@/hooks/useRewardHooks";
import { isAuthenticated } from "@/utils/isAuthenticated";
import type { IShopRedemptionRecord } from "@/types/rewards";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type ShopCategory =
  | "ALL"
  | "COLLECTIBLE"
  | "GIFT_CARD"
  | "COUPON"
  | "SWAG"
  | "PERK";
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
  image?: string;
  PreviewIcon?: React.FC<{ className?: string }>;
  deliveryType: "Instant Code" | "Shipping" | "Account Perk";
}

const SHOP_ITEMS: ShopItem[] = [
  {
    id: "binary-titan",
    title: "Binary Titan Crest",
    subtitle: "Exclusive Animated Badge",
    description:
      "Unlock the molten-orange Binary Titan Crest medallion to showcase and equip on your ByteBox profile.",
    category: "COLLECTIBLE",
    cost: 280,
    badge: "Badge",
    PreviewIcon: BinaryTitanIcon,
    deliveryType: "Account Perk",
  },
  {
    id: "royal-gold-frame",
    title: "Royal Gold Frame",
    subtitle: "Exclusive Animated Avatar Ring",
    description:
      "Unlock the luxury Royal Gold halo frame crowned for your avatar on Profile & Leaderboard.",
    category: "COLLECTIBLE",
    cost: 620,
    badge: "Frame",
    PreviewIcon: RoyalGoldAvatarFrame,
    deliveryType: "Account Perk",
  },
  {
    id: "streak-restore-pack",
    title: "Streak Restore Pack (2×)",
    subtitle: "One-Time Streak Recovery",
    description:
      "Collect 2 Streak Restores to recover a lost coding streak whenever you miss a day.",
    category: "PERK",
    cost: 350,
    image: proPassImg,
    deliveryType: "Account Perk",
  },
  {
    id: "amazon-500",
    title: "Amazon Gift Card ₹500",
    subtitle: "Amazon Pay e-Voucher",
    description:
      "Redeem for ₹500 Amazon Pay balance usable across electronics, books, and everyday essentials.",
    category: "GIFT_CARD",
    cost: 1500,
    badge: "Popular",
    image: giftCardImg,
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
    image: giftCardImg,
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
    image: giftCardImg,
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
    image: giftCardImg,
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
    image: couponVoucherImg,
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
    image: couponVoucherImg,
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
    image: couponVoucherImg,
    deliveryType: "Instant Code",
  },
  {
    id: "bytebox-tshirt",
    title: "ByteBox Developer Tee",
    subtitle: "Limited Edition Cotton Tee",
    description:
      "Heavyweight 240 GSM matte black developer t-shirt with minimalist ByteBox <codes/> print.",
    category: "SWAG",
    cost: 3200,
    badge: "Limited",
    image: devTeeImg,
    deliveryType: "Shipping",
  },
  {
    id: "bytebox-stickers",
    title: "ByteBox Sticker Pack",
    subtitle: "Die-Cut Matte Vinyl (8 pcs)",
    description:
      "Waterproof die-cut developer stickers for your laptop, bottle, and mechanical keyboard.",
    category: "SWAG",
    cost: 600,
    image: stickersImg,
    deliveryType: "Shipping",
  },
  {
    id: "desk-mat",
    title: "Algorithmic Desk Mat",
    subtitle: "900×400mm Stitched Edge",
    description:
      "Smooth micro-weave desk mat featuring subtle grid accents for your coding setup.",
    category: "SWAG",
    cost: 2400,
    image: deskMatImg,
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
    image: proPassImg,
    deliveryType: "Account Perk",
  },
];

const CATEGORIES: { key: ShopCategory; label: string }[] = [
  { key: "ALL", label: "All" },
  { key: "COLLECTIBLE", label: "Collectibles" },
  { key: "GIFT_CARD", label: "Gift Cards" },
  { key: "COUPON", label: "Coupons" },
  { key: "SWAG", label: "Swag" },
  { key: "PERK", label: "Perks" },
];

export default function ShopPage() {
  const isAuth = isAuthenticated();
  const { data: profileData } = useGetHeaderProfile();
  const { data: shopData } = useMyShopData();
  const { data: myRewardsData } = useGetMyRewards();
  const { mutate: redeemItem, isPending: isRedeemPending } = useRedeemShopItem();

  const token = localStorage.getItem("token");
  const currentUser = token ? (profileData?.data ?? profileData) : null;

  const redemptions: IShopRedemptionRecord[] = useMemo(
    () => shopData?.data?.redemptions ?? [],
    [shopData],
  );

  const ownedCollectibleIds = useMemo(() => {
    const owned = new Set<string>();
    redemptions.forEach((r) => {
      if (r.category === "COLLECTIBLE") owned.add(r.itemId);
    });
    const rewards = Array.isArray(myRewardsData?.data) ? myRewardsData.data : [];
    rewards.forEach((r) => {
      if (r.claimed) owned.add(r.value);
    });
    return owned;
  }, [redemptions, myRewardsData]);

  const [category, setCategory] = useState<ShopCategory>("ALL");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<ActiveTab>("catalog");
  const [selectedItem, setSelectedItem] = useState<ShopItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const availableCoins: number =
    shopData?.data?.availableCoins ??
    currentUser?.byteCoins ??
    currentUser?.points ??
    0;

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = SHOP_ITEMS.filter((item) => {
      if (category !== "ALL" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q)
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

    redeemItem(selectedItem.id, {
      onSuccess: () => {
        setSelectedItem(null);
        setActiveTab("history");
      },
    });
  };

  const handleCopyCode = (record: IShopRedemptionRecord) => {
    if (!record.code) return;
    navigator.clipboard.writeText(record.code);
    setCopiedId(record.id);
    toast.success("Voucher code copied!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const selectedIsOwned = Boolean(
    selectedItem &&
      selectedItem.category === "COLLECTIBLE" &&
      ownedCollectibleIds.has(selectedItem.id),
  );

  return (
    <TooltipProvider delayDuration={150}>
      <div className="relative h-full min-h-0 overflow-y-auto bg-(--bg-secondary) transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
          {/* Clean Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-(--border-primary) dark:border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500/12 border border-orange-500/25 flex items-center justify-center text-orange-500 shrink-0">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                    ByteBox Shop
                  </h1>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        type="button"
                        aria-label="About ByteBox Shop"
                        className="text-muted-foreground hover:text-foreground transition-colors cursor-help"
                      >
                        <Info className="w-4 h-4" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent side="right" className="max-w-xs text-xs">
                      Redeem Byte Coins for exclusive badges, avatar frames,
                      gift cards, coupons, swag, and Streak Restores.
                    </TooltipContent>
                  </Tooltip>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Redeem Byte Coins for collectibles, gift cards, and swag
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30">
                <Coins className="w-4 h-4 text-amber-500" />
                <div className="leading-none">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                    Balance
                  </span>
                  <span className="text-sm sm:text-base font-black text-amber-600 dark:text-amber-300 tabular-nums">
                    {isAuth ? `${availableCoins.toLocaleString()} BC` : "—"}
                  </span>
                </div>
              </div>

              {!isAuth && (
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-xl bg-orange-500 text-white text-xs font-bold hover:bg-orange-600 transition-colors"
                >
                  Login
                </Link>
              )}
            </div>
          </div>

          {/* Controls Bar: Tabs + Category Pills + Search/Sort */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center p-1 rounded-xl bg-muted/70 dark:bg-white/[0.04] border border-border/60 dark:border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setActiveTab("catalog")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    activeTab === "catalog"
                      ? "bg-orange-500 text-white shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Catalog
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("history")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    activeTab === "history"
                      ? "bg-orange-500 text-white shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <History className="w-3.5 h-3.5" />
                  Redemptions ({redemptions.length})
                </button>
              </div>

              {activeTab === "catalog" && (
                <div className="flex flex-wrap items-center gap-1.5 ml-0 sm:ml-1">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => setCategory(cat.key)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                        category === cat.key
                          ? "bg-foreground text-background border-foreground"
                          : "bg-card/80 dark:bg-white/[0.03] border-border dark:border-white/10 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {activeTab === "catalog" && (
              <div className="flex items-center gap-2">
                <div className="relative flex items-center">
                  <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    aria-label="Search shop rewards"
                    className="h-8 w-40 sm:w-48 pl-8 pr-3 rounded-xl text-xs bg-card/80 dark:bg-white/[0.04] border border-border dark:border-white/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-orange-500/60"
                  />
                </div>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Sort shop items"
                  className="h-8 px-2.5 rounded-xl text-xs font-medium bg-card/80 dark:bg-white/[0.04] border border-border dark:border-white/10 text-foreground focus:outline-none focus:ring-1 focus:ring-orange-500/60 cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Coins: Low → High</option>
                  <option value="price-desc">Coins: High → Low</option>
                </select>
              </div>
            )}
          </div>

          {activeTab === "catalog" ? (
            filteredItems.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border dark:border-white/15 py-16 text-center">
                <Package className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm font-medium text-muted-foreground">
                  No rewards match your search.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pb-8">
                {filteredItems.map((item, idx) => {
                  const canAfford = isAuth && availableCoins >= item.cost;
                  const isOwned =
                    item.category === "COLLECTIBLE" &&
                    ownedCollectibleIds.has(item.id);

                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.22,
                        delay: Math.min(idx * 0.03, 0.22),
                      }}
                      className="group flex flex-col rounded-2xl border border-border dark:border-white/10 bg-card/90 dark:bg-[#16161a] overflow-hidden shadow-sm hover:shadow-xl hover:border-orange-500/40 transition-all duration-200"
                    >
                      {/* Clean Product Visual Stage */}
                      <div
                        onClick={() => setSelectedItem(item)}
                        className="relative h-44 w-full overflow-hidden bg-[#0b0c10] cursor-pointer"
                      >
                        {item.PreviewIcon ? (
                          <div className="relative h-full w-full flex items-center justify-center p-4">
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:16px_16px]"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.05),transparent_70%)]"
                            />
                            <div className="relative z-10 scale-105 transition-transform duration-300 group-hover:scale-110">
                              <item.PreviewIcon className="" />
                            </div>
                          </div>
                        ) : (
                          <>
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/55 via-transparent to-black/15" />
                          </>
                        )}

                        {item.badge && (
                          <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/60 text-white backdrop-blur-md border border-white/15">
                            {item.badge}
                          </span>
                        )}

                        {/* Info Tooltip Button */}
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedItem(item);
                              }}
                              aria-label={`Details for ${item.title}`}
                              className="absolute top-3 right-3 w-7 h-7 rounded-full bg-black/55 hover:bg-black/80 text-white/90 backdrop-blur-md border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <Info className="w-3.5 h-3.5" />
                            </button>
                          </TooltipTrigger>
                          <TooltipContent
                            side="top"
                            className="max-w-[230px] text-xs space-y-1 p-2.5"
                          >
                            <p className="font-semibold">{item.subtitle}</p>
                            <p className="opacity-85 leading-relaxed">
                              {item.description}
                            </p>
                            <p className="text-[10px] font-semibold uppercase tracking-wider opacity-75 pt-0.5">
                              Delivery: {item.deliveryType}
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </div>

                      {/* Minimal Card Footer */}
                      <div className="p-4 flex flex-col gap-3">
                        <h3 className="text-sm sm:text-[15px] font-bold text-foreground truncate">
                          {item.title}
                        </h3>

                        <div className="flex items-center justify-between gap-2">
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-600 dark:text-amber-300 font-black text-xs sm:text-sm tabular-nums">
                            <Coins className="w-3.5 h-3.5" />
                            <span>{item.cost.toLocaleString()} BC</span>
                          </div>

                          {isOwned ? (
                            <Link
                              to="/rewards"
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-500/12 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400"
                            >
                              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                              Owned
                            </Link>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setSelectedItem(item)}
                              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                !isAuth
                                  ? "bg-muted text-foreground hover:bg-muted/80"
                                  : canAfford
                                    ? "bg-linear-to-r from-orange-500 to-amber-500 text-white shadow-xs hover:opacity-95"
                                    : "bg-muted/80 text-muted-foreground hover:text-foreground"
                              }`}
                            >
                              {isAuth && !canAfford && (
                                <Lock className="w-3 h-3" />
                              )}
                              <span>Redeem</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )
          ) : (
            /* My Redemptions History */
            <div className="rounded-2xl border border-border dark:border-white/10 bg-card/90 dark:bg-[#16161a] overflow-hidden shadow-md mb-8">
              {redemptions.length === 0 ? (
                <div className="py-16 px-4 text-center">
                  <Ticket className="w-9 h-9 text-muted-foreground mx-auto mb-2.5 opacity-70" />
                  <p className="text-sm font-semibold text-foreground">
                    No redemptions yet
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab("catalog")}
                    className="mt-4 px-4 py-2 rounded-xl bg-orange-500 text-white text-xs font-bold hover:bg-orange-600 transition-colors cursor-pointer"
                  >
                    Browse Catalog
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
                          {new Date(record.redeemedAt).toLocaleDateString()} •{" "}
                          {record.cost.toLocaleString()} BC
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

        {/* Info + Redeem Modal */}
        <Dialog
          open={Boolean(selectedItem)}
          onOpenChange={(open) => {
            if (!open) setSelectedItem(null);
          }}
        >
          {selectedItem && (
            <DialogContent className="sm:max-w-md rounded-2xl border border-border bg-card overflow-hidden p-0">
              <div className="relative h-44 w-full bg-[#0b0c10]">
                {selectedItem.PreviewIcon ? (
                  <div className="relative h-full w-full flex items-center justify-center p-4">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:16px_16px]"
                    />
                    <div className="relative z-10 scale-115">
                      <selectedItem.PreviewIcon className="" />
                    </div>
                  </div>
                ) : (
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    className="w-full h-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-5 right-5 flex items-end justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                      {selectedItem.subtitle}
                    </span>
                    <DialogHeader className="text-left space-y-0">
                      <DialogTitle className="text-lg font-bold text-white">
                        {selectedItem.title}
                      </DialogTitle>
                    </DialogHeader>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/15 text-white backdrop-blur-md">
                    {selectedItem.deliveryType}
                  </span>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <DialogDescription className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {selectedItem.description}
                </DialogDescription>

                <div className="rounded-xl bg-muted/50 dark:bg-white/[0.04] border border-border dark:border-white/10 p-3.5 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Balance</span>
                    <span className="font-bold text-foreground tabular-nums">
                      {isAuth
                        ? `${availableCoins.toLocaleString()} BC`
                        : "Not logged in"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Price</span>
                    <span className="font-bold text-amber-500 tabular-nums">
                      -{selectedItem.cost.toLocaleString()} BC
                    </span>
                  </div>
                  {isAuth && !selectedIsOwned && (
                    <div className="flex justify-between pt-1.5 border-t border-border/60">
                      <span className="font-semibold text-foreground">
                        Remaining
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

                <DialogFooter className="gap-2 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold border border-border text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    Close
                  </button>

                  {!isAuth ? (
                    <Link
                      to="/login"
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-orange-500 text-white hover:bg-orange-600 transition-colors"
                    >
                      Login to Redeem
                    </Link>
                  ) : selectedIsOwned ? (
                    <Link
                      to="/rewards"
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-foreground text-background"
                    >
                      Equip in Rewards
                    </Link>
                  ) : (
                    <button
                      type="button"
                      disabled={
                        isRedeemPending || availableCoins < selectedItem.cost
                      }
                      onClick={handleConfirmRedeem}
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-linear-to-r from-orange-500 to-amber-500 text-white disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {isRedeemPending
                        ? "Processing..."
                        : `Redeem for ${selectedItem.cost.toLocaleString()} BC`}
                    </button>
                  )}
                </DialogFooter>
              </div>
            </DialogContent>
          )}
        </Dialog>
      </div>
    </TooltipProvider>
  );
}
