import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  BadgeCheck,
  Check,
  Crown,
  Gift,
  Loader2,
  Rocket,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { toast } from "sonner";
import Footer from "@/components/layout/Footer";
import {
  useCreateOrder,
  usePaymentStatus,
  useVerifyPayment,
} from "@/hooks/usePaymentHooks";
import { useGetHeaderProfile } from "@/hooks/useGetHeaderProfile";
import { isAuthenticated } from "@/utils/isAuthenticated";
import { useIsPremium } from "@/hooks/useIsPremium";

interface RazorpayOrderResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayCheckoutOptions {
  key: string;
  amount: number;
  currency: string;
  order_id: string;
  name: string;
  description: string;
  prefill?: {
    name?: string;
    email?: string;
  };
  notes?: Record<string, string>;
  handler: (response: RazorpayOrderResponse) => void | Promise<void>;
  modal?: {
    ondismiss?: () => void;
  };
  theme?: {
    color?: string;
  };
}

export default function PricingPage() {
  const navigate = useNavigate();
  const isAuth = isAuthenticated();
  const { data: profileData } = useGetHeaderProfile();
  const currentUser = isAuth ? (profileData?.data ?? profileData) : null;

  const { mutateAsync: createOrder, isPending: isCreating } = useCreateOrder();
  const { mutateAsync: verifyPay, isPending: isVerifying } = useVerifyPayment();
  const { data: paymentStatus } = usePaymentStatus();
  const isPremiumFromProfile = useIsPremium();

  const isPremiumUser = Boolean(
    isPremiumFromProfile || paymentStatus?.isPremium,
  );
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const isLoading = isCreating || isVerifying || isCheckoutOpen;

  const handleUpgrade = async () => {
    if (!isAuth) {
      toast.info("Please login to upgrade to Lifetime PRO");
      navigate("/login");
      return;
    }

    if (isPremiumUser) {
      toast.info("Your Lifetime PRO membership is already active.");
      return;
    }

    try {
      const orderData = await createOrder();
      const checkoutKey =
        orderData.keyId || import.meta.env.VITE_RAZORPAY_KEY_ID;

      if (!checkoutKey) {
        toast.error("Razorpay key is not configured.");
        return;
      }

      const RazorpayCtor = (
        window as unknown as {
          Razorpay?: new (opts: RazorpayCheckoutOptions) => {
            on: (
              event: string,
              cb: (res: { error?: { description?: string } }) => void,
            ) => void;
            open: () => void;
          };
        }
      ).Razorpay;

      if (!RazorpayCtor) {
        toast.error("Razorpay Checkout failed to load. Please refresh and try again.");
        return;
      }

      const options: RazorpayCheckoutOptions = {
        key: checkoutKey,
        amount: orderData.amount,
        currency: orderData.currency,
        order_id: orderData.orderId,
        name: "ByteBox Codes",
        description: "PRO Lifetime Membership (One-Time)",
        prefill: {
          name: currentUser?.name || undefined,
          email: currentUser?.email || undefined,
        },
        notes: {
          planType: orderData.planType || "LIFETIME",
        },
        handler: async function (response: RazorpayOrderResponse) {
          setIsCheckoutOpen(false);
          try {
            await verifyPay({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });
            toast.success("Lifetime PRO activated! Welcome to ByteBox PRO.");
            navigate("/byte-pass");
          } catch (error: unknown) {
            const err = error as { response?: { data?: { message?: string } } };
            toast.error(
              err.response?.data?.message ||
                "Payment verification failed. Please contact support.",
            );
          }
        },
        modal: {
          ondismiss: () => {
            setIsCheckoutOpen(false);
          },
        },
        theme: {
          color: "#f97316",
        },
      };

      const rzp = new RazorpayCtor(options);
      rzp.on("payment.failed", function (response) {
        setIsCheckoutOpen(false);
        toast.error("Payment failed", {
          description:
            response.error?.description ||
            "Your payment could not be completed. No charge was applied.",
        });
      });

      setIsCheckoutOpen(true);
      rzp.open();
    } catch (error: unknown) {
      setIsCheckoutOpen(false);
      const err = error as { response?: { data?: { message?: string } } };
      toast.error(
        err.response?.data?.message || "Failed to initiate secure checkout",
      );
    }
  };

  return (
    <div className="min-h-full flex flex-col bg-(--bg-secondary) text-foreground transition-colors duration-200">
      <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-8 sm:py-10">
        {/* Compact Sharp Header */}
        <div className="max-w-2xl mx-auto text-center mb-7">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-orange-500/10 border border-orange-500/25 text-orange-600 dark:text-orange-400 text-[11px] font-bold uppercase tracking-wider mb-3">
            <Crown className="w-3.5 h-3.5" />
            ByteBox PRO
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-2">
            Simple, Lifetime Pricing
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
            Pay once to unlock Byte Pass PRO, bonus XP, and your verified badge forever.
          </p>
        </div>

        {/* Compact Two-Column Plan Grid */}
        <div className="max-w-3xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          {/* Basic Plan */}
          <div className="flex flex-col p-6 rounded-2xl border border-border dark:border-white/10 bg-card/90 dark:bg-[#141416] shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-foreground">Basic</h2>
              <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-muted dark:bg-white/[0.06] text-muted-foreground">
                Starter
              </span>
            </div>

            <div className="flex items-baseline gap-1.5 pb-5 mb-5 border-b border-border/60 dark:border-white/[0.08]">
              <span className="text-3xl font-black tracking-tight text-foreground">
                Free
              </span>
              <span className="text-xs font-medium text-muted-foreground">
                forever
              </span>
            </div>

            <ul className="space-y-3 mb-6 flex-1 text-xs sm:text-[13px] text-muted-foreground">
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Access to all coding problems</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Free Byte Pass milestones & rewards</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Global Leaderboard rankings</span>
              </li>
              <li className="flex items-center gap-2.5 opacity-55">
                <X className="w-4 h-4 shrink-0" />
                <span className="line-through">Extra +10 XP per solved problem</span>
              </li>
              <li className="flex items-center gap-2.5 opacity-55">
                <X className="w-4 h-4 shrink-0" />
                <span className="line-through">Verified badge & animated cosmetics</span>
              </li>
            </ul>

            <Link
              to="/problems"
              className="w-full py-2.5 px-4 text-center rounded-xl text-xs font-bold bg-muted/80 dark:bg-white/[0.06] text-foreground border border-border dark:border-white/10 hover:bg-muted dark:hover:bg-white/10 transition-colors"
            >
              Start Coding Free
            </Link>
          </div>

          {/* PRO Lifetime Plan */}
          <div className="relative flex flex-col p-6 rounded-2xl border border-orange-500/45 bg-card/95 dark:bg-[#161412] shadow-lg shadow-orange-500/5 overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1 bg-linear-to-r from-amber-500 via-orange-500 to-amber-400" />

            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-orange-500 flex items-center gap-1.5">
                <Crown className="w-4 h-4" />
                PRO
              </h2>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-orange-500/15 border border-orange-500/30 text-orange-500">
                {isPremiumUser ? "Active • Lifetime" : "Lifetime"}
              </span>
            </div>

            <div className="flex items-baseline gap-1.5 pb-5 mb-5 border-b border-border/60 dark:border-white/[0.08]">
              <span className="text-3xl font-black tracking-tight bg-clip-text text-transparent bg-linear-to-r from-amber-400 to-orange-500 tabular-nums">
                ₹99
              </span>
              <span className="text-xs font-semibold text-muted-foreground">
                / one-time lifetime
              </span>
            </div>

            <ul className="space-y-3 mb-6 flex-1 text-xs sm:text-[13px] text-foreground/90">
              <li className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-md bg-orange-500/15 flex items-center justify-center shrink-0">
                  <Rocket className="w-3 h-3 text-orange-500" />
                </span>
                <span>
                  <strong className="font-semibold text-foreground">Extra +10 XP</strong>{" "}
                  on every problem solved
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-md bg-orange-500/15 flex items-center justify-center shrink-0">
                  <BadgeCheck className="w-3.5 h-3.5 text-orange-50 fill-orange-500" />
                </span>
                <span>
                  <strong className="font-semibold text-foreground">Verified badge</strong>{" "}
                  next to your name
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-md bg-orange-500/15 flex items-center justify-center shrink-0">
                  <Sparkles className="w-3 h-3 text-orange-500" />
                </span>
                <span>
                  Exclusive{" "}
                  <strong className="font-semibold text-foreground">
                    animated titles & avatar frames
                  </strong>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-md bg-orange-500/15 flex items-center justify-center shrink-0">
                  <Gift className="w-3 h-3 text-orange-500" />
                </span>
                <span>
                  Full{" "}
                  <strong className="font-semibold text-foreground">
                    Byte Pass PRO
                  </strong>{" "}
                  track unlocked
                </span>
              </li>
              <li className="flex items-center gap-2.5 pt-2.5 border-t border-border/60 dark:border-white/[0.08] text-muted-foreground">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Everything in Basic included</span>
              </li>
            </ul>

            <div className="space-y-2 mt-auto">
              {isPremiumUser ? (
                <div className="space-y-2">
                  <div className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/12 border border-emerald-500/30">
                    <ShieldCheck className="w-4 h-4" />
                    Lifetime PRO Active
                  </div>
                  {paymentStatus?.activePaymentId && (
                    <p className="text-center text-[11px] font-mono text-muted-foreground truncate">
                      Payment ID: {paymentStatus.activePaymentId}
                    </p>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleUpgrade}
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-linear-to-r from-amber-500 to-orange-500 hover:opacity-95 transition-opacity shadow-sm cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed"
                >
                  {isCreating ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" /> Creating Order...
                    </>
                  ) : isVerifying ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" /> Verifying Payment...
                    </>
                  ) : isCheckoutOpen ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" /> Complete Checkout...
                    </>
                  ) : (
                    "Buy Lifetime PRO — ₹99"
                  )}
                </button>
              )}
              <p className="text-center text-[11px] font-medium text-muted-foreground">
                {isPremiumUser
                  ? "Permanent lifetime access — no renewals or recurring fees."
                  : "One-time Razorpay checkout. No recurring charges."}
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
