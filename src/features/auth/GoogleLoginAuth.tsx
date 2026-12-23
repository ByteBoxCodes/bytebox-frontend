import { GoogleLogin } from "@react-oauth/google";
import axios, { type AxiosError } from "axios";
import { Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import api from "@/lib/axios";

interface GoogleLoginAuthProps {
  mode?: "login" | "signup";
  disabled?: boolean;
  onPendingChange?: (pending: boolean) => void;
}

export default function GoogleLoginAuth({
  mode = "login",
  disabled = false,
  onPendingChange,
}: GoogleLoginAuthProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [buttonWidth, setButtonWidth] = useState(400);
  const [isButtonReady, setIsButtonReady] = useState(false);
  const [isPending, setIsPending] = useState(false);

  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const updatePending = (pending: boolean) => {
    setIsPending(pending);
    onPendingChange?.(pending);
  };

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setButtonWidth(Math.min(containerRef.current.offsetWidth || 400, 400));
      }
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const checkMounted = () => {
      if (el.querySelector("iframe, [role='button']")) {
        setIsButtonReady(true);
        return true;
      }
      return false;
    };

    if (checkMounted()) return;

    const observer = new MutationObserver(() => {
      if (checkMounted()) {
        observer.disconnect();
      }
    });
    observer.observe(el, { childList: true, subtree: true });

    // Safety fallback so UI never gets stuck in skeleton if third-party script is slow
    const fallbackTimer = window.setTimeout(() => {
      setIsButtonReady(true);
      observer.disconnect();
    }, 2500);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  const handleSuccess = async (credentialResponse: { credential?: string }) => {
    const idToken = credentialResponse.credential;
    if (!idToken) {
      toast.error("Google sign-in failed", {
        description: "No authentication credential was returned by Google.",
      });
      return;
    }

    updatePending(true);
    try {
      const res = await axios.post<{ data?: string; message?: string }>(
        `${api.defaults.baseURL}/users/google`,
        { idToken },
        { withCredentials: true }
      );

      const token = res.data?.data;
      if (!token) {
        throw new Error(res.data?.message || "Missing session token from server.");
      }

      localStorage.setItem("token", token);
      await queryClient.invalidateQueries({ queryKey: ["profile"] });
      toast.success(
        mode === "signup"
          ? "Account connected with Google!"
          : "Logged in with Google!"
      );
      navigate("/problems");
    } catch (error: unknown) {
      const axiosErr = error as AxiosError<{ message?: string }>;
      const message =
        axiosErr?.response?.data?.message ||
        (error instanceof Error ? error.message : null) ||
        "Unable to complete Google sign-in. Please try again.";
      toast.error("Google sign-in failed", { description: message });
      updatePending(false);
    }
  };

  const pendingLabel =
    mode === "signup"
      ? "Creating account with Google..."
      : "Signing in with Google...";

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-[40px] flex justify-center items-center"
      aria-busy={isPending || !isButtonReady}
    >
      {/* Initial GSI script loading skeleton */}
      {!isButtonReady && !isPending && (
        <Skeleton className="absolute inset-0 mx-auto h-[40px] w-full max-w-[400px] rounded-md" />
      )}

      {/* OAuth token exchange pending state */}
      {isPending && (
        <div
          role="status"
          aria-live="polite"
          className="relative z-20 h-[40px] w-full max-w-[400px] rounded-md border border-(--border-primary) dark:border-(--dk-border-muted) bg-white dark:bg-(--dk-surface) flex items-center justify-center gap-2.5 px-4 overflow-hidden shadow-xs"
        >
          <Skeleton className="absolute inset-0 rounded-none opacity-45" />
          <Loader2 className="relative z-10 w-4 h-4 animate-spin text-orange-500 shrink-0" />
          <span className="relative z-10 text-sm font-medium text-(--text-primary) dark:text-(--dk-text)">
            {pendingLabel}
          </span>
        </div>
      )}

      {/* Keep GoogleLogin mounted while invisible during load/pending/disabled */}
      <div
        className={`w-full flex justify-center transition-opacity duration-200 ${
          isPending
            ? "hidden"
            : !isButtonReady
              ? "opacity-0 pointer-events-none"
              : disabled
                ? "opacity-50 pointer-events-none"
                : "opacity-100"
        }`}
      >
        <GoogleLogin
          width={buttonWidth}
          text={mode === "signup" ? "signup_with" : "signin_with"}
          onSuccess={handleSuccess}
          onError={() => {
            updatePending(false);
            toast.error("Google sign-in failed", {
              description: "The Google authentication popup was closed or failed.",
            });
          }}
        />
      </div>
    </div>
  );
}
