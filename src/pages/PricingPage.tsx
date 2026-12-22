import { Link, useNavigate } from "react-router-dom";
import {
  BadgeCheck,
  Check,
  Crown,
  Gift,
  Loader2,
  Rocket,
  Sparkles,
  X,
} from "lucide-react";
import { toast } from "sonner";
import Footer from "@/components/layout/Footer";
import { useCreateSubscription, useVerifyPayment } from "@/hooks/usePaymentHooks";
import { isAuthenticated } from "@/utils/isAuthenticated";
import { useIsPremium } from "@/hooks/useIsPremium";

export default function PricingPage() {
  const navigate = useNavigate();
  const { mutateAsync: createSub, isPending: isCreating } = useCreateSubscription();
  const { mutateAsync: verifyPay, isPending: isVerifying } = useVerifyPayment();
  const isPremiumUser = useIsPremium();
  const isLoading = isCreating || isVerifying;

  const handleUpgrade = async () => {
    if (!isAuthenticated()) {
      toast.info("Please login to upgrade to PRO");
      navigate("/login");
      return;
    }

    try {
      const data = await createSub();

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        subscription_id: data.subscriptionId,
        name: "ByteBox Codes",
        description: "PRO Lifetime Membership",
        handler: async function (response: {
          razorpay_payment_id: string;
          razorpay_subscription_id: string;
          razorpay_signature: string;
        }) {
          try {
            await verifyPay({
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySubscriptionId: response.razorpay_subscription_id,
              razorpaySignature: response.razorpay_signature,
            });
            toast.success("PRO Lifetime activated! Welcome to ByteBox PRO.");
            navigate("/byte-pass");
          } catch {
            toast.error("Payment verification failed. Please contact support.");
          }
        },
        theme: {
          color: "#f97316",
        },
      };

      const RazorpayCtor = (
        window as unknown as {
          Razorpay: new (opts: typeof options) => {
            on: (
              event: string,
              cb: (res: { error: { description: string } }) => void,
            ) => void;
            open: () => void;
          };
        }
      ).Razorpay;
      const rzp = new RazorpayCtor(options);
      rzp.on("payment.failed", function (response) {
        toast.error("Payment failed", {
          description: response.error.description,
        });
      });
      rzp.open();
    } catch (error: unknown) {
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
                Lifetime
              </span>
            </div>

            <div className="flex items-baseline gap-1.5 pb-5 mb-5 border-b border-border/60 dark:border-white/[0.08]">
              <span className="text-3xl font-black tracking-tight bg-clip-text text-transparent bg-linear-to-r from-amber-400 to-orange-500 tabular-nums">
                ₹99
              </span>
              <span className="text-xs font-semibold text-muted-foreground">
                / lifetime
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
              <button
                type="button"
                onClick={handleUpgrade}
                disabled={isLoading || isPremiumUser}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-linear-to-r from-amber-500 to-orange-500 hover:opacity-95 transition-opacity shadow-sm cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> Processing...
                  </>
                ) : isPremiumUser ? (
                  "PRO Lifetime Active"
                ) : (
                  "Get Lifetime PRO — ₹99"
                )}
              </button>
              <p className="text-center text-[11px] font-medium text-muted-foreground">
                {isPremiumUser
                  ? "Your lifetime PRO access is active."
                  : "One-time payment. No recurring charges."}
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
