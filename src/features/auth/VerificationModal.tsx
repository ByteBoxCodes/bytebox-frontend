import { useEffect, useState } from "react";
import { Clock, Loader2, MailWarning, RefreshCw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import type { AxiosError } from "axios";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter
} from "@/components/ui/dialog";
import { resendVerificationEmail } from "@/apis/authApi";

interface VerificationModalProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    email: string;
}

const RESEND_COOLDOWN_MS = 2 * 60 * 1000;

function getCooldownKey(email: string): string {
    return `verify_resend_until:${email.trim().toLowerCase()}`;
}

function getRemainingSeconds(email: string): number {
    if (!email) return 0;
    const raw = localStorage.getItem(getCooldownKey(email));
    if (!raw) return 0;
    const until = Number(raw);
    if (!Number.isFinite(until)) return 0;
    const diff = Math.ceil((until - Date.now()) / 1000);
    if (diff <= 0) {
        localStorage.removeItem(getCooldownKey(email));
        return 0;
    }
    return diff;
}

function formatCountdown(totalSeconds: number): string {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export default function VerificationModal({ isOpen, setIsOpen, email }: VerificationModalProps) {
    const navigate = useNavigate();
    const [isResending, setIsResending] = useState(false);
    const [cooldownSeconds, setCooldownSeconds] = useState(() => getRemainingSeconds(email));

    useEffect(() => {
        if (!isOpen) return;

        const syncRemaining = () => {
            setCooldownSeconds(getRemainingSeconds(email));
        };

        syncRemaining();
        const interval = window.setInterval(syncRemaining, 1000);
        return () => window.clearInterval(interval);
    }, [isOpen, email]);

    const handleClose = () => {
        navigate("/login");
        setIsOpen(false);
    };

    const handleResend = async () => {
        if (!email || isResending || cooldownSeconds > 0) return;
        setIsResending(true);
        try {
            await resendVerificationEmail(email);
            const until = Date.now() + RESEND_COOLDOWN_MS;
            localStorage.setItem(getCooldownKey(email), String(until));
            setCooldownSeconds(Math.ceil(RESEND_COOLDOWN_MS / 1000));
            toast.success("Verification email resent!", {
                description: `Please check ${email} (including spam).`,
            });
        } catch (error: unknown) {
            const err = error as AxiosError<{ message?: string }>;
            toast.error("Failed to resend email", {
                description: err.response?.data?.message || "Please try again shortly.",
            });
        } finally {
            setIsResending(false);
        }
    };

    const isResendDisabled = isResending || !email || cooldownSeconds > 0;

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent showCloseButton={false} className="sm:max-w-md text-center p-8 overflow-hidden">
                {/* Background decoration */}
                <div className="absolute top-0 inset-x-0 h-32 bg-linear-to-b from-amber-50 to-transparent dark:from-amber-950/20 pointer-events-none" />

                <DialogHeader className="relative z-10 flex flex-col items-center pt-2">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/30 mb-6 shadow-sm ring-4 ring-amber-50 dark:ring-amber-950/30">
                        <MailWarning className="h-10 w-10 text-amber-600 dark:text-amber-500 animate-pulse" />
                        <div className="absolute top-0 right-0 h-5 w-5 rounded-full bg-green-500 border-2 border-white dark:border-(--dk-bg-primary) animate-ping" />
                        <div className="absolute top-0 right-0 h-5 w-5 rounded-full bg-green-500 border-2 border-white dark:border-(--dk-bg-primary)" />
                    </div>
                    <DialogTitle className="text-2xl font-bold tracking-tight text-(--text-primary) dark:text-(--dk-text)">
                        Verify Your Email
                    </DialogTitle>
                    <DialogDescription className="text-base mt-3 leading-relaxed">
                        We've sent a verification link to<br />
                        <span className="font-semibold text-lg text-(--text-primary) dark:text-(--dk-text) inline-block mt-1 bg-black/5 dark:bg-white/5 px-3 py-1 rounded-md">
                            {email}
                        </span>
                        <br /><span className="inline-block mt-3">Please check your inbox and click the link to verify your account and start coding.</span>
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter className="sm:justify-center flex-col sm:flex-col gap-2.5 mt-8 relative z-10">
                    <Button
                        type="button"
                        variant="default"
                        onClick={handleClose}
                        className="bg-(--btn-primary-bg) text-(--btn-primary-text) hover:bg-(--btn-primary-hover) w-full h-12 rounded-xl text-md font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md border border-transparent dark:border-white/10"
                    >
                        I'll Check My Email
                    </Button>
                    <Button
                        type="button"
                        variant="ghost"
                        disabled={isResendDisabled}
                        onClick={handleResend}
                        className="w-full h-10 rounded-xl text-sm font-medium text-(--text-secondary) hover:text-(--text-primary) dark:text-(--dk-text-muted) dark:hover:text-(--dk-text) disabled:opacity-60"
                    >
                        {isResending ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Resending...
                            </>
                        ) : cooldownSeconds > 0 ? (
                            <>
                                <Clock className="mr-2 h-3.5 w-3.5" />
                                <span className="tabular-nums">
                                    Resend available in {formatCountdown(cooldownSeconds)}
                                </span>
                            </>
                        ) : (
                            <>
                                <RefreshCw className="mr-2 h-3.5 w-3.5" />
                                Resend verification email
                            </>
                        )}
                    </Button>
                </DialogFooter>

                {/* Footnote */}
                <p className="mt-4 text-sm text-(--text-tertiary) dark:text-(--dk-text-faint) relative z-10">
                    Didn't receive it? Check your spam folder.
                </p>
            </DialogContent>
        </Dialog>
    );
}
