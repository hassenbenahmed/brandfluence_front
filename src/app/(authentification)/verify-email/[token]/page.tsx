"use client";
import { useTokenVerifyEmail } from "@/app/hooks/use-token-verify-email";
import BackButton from "@/components/shared/BackButton";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import VerifyEmailForm from "./_components/VerifyEmailForm";
import { toast } from "sonner";
import { useQueryState } from "nuqs";

const TIMER_SECONDS = 120;

const VerifyEmailPage = () => {
  const [email] = useQueryState("email");

  const token = useTokenVerifyEmail();
  const [resendLoading, setResendLoading] = useState<boolean>(false);
  const [resendTimer, setResendTimer] = useState<number>(TIMER_SECONDS);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleResendOtp = () => {
    setResendLoading(true);
    setTimeout(() => {
      setResendLoading(false);
      setResendTimer(TIMER_SECONDS);
      toast.success("OTP has been resent to your email");
    }, 2000);
  };

  return (
    <div className="min-h-screen pageBackgroundColor flex items-center justify-center p-4">
      <Card className="w-full max-w-xl bg-slate-800 border-slate-700">
        <div className="p-8">
          <div className="mb-8">
            <BackButton />
            <div className="mb-8 text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✉️</span>
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">
                Verify Your Email
              </h1>
              <p className="text-slate-400">
                We've sent a 6-digit code to{" "}
                <span className="text-green-400 font-medium">{email}</span>
              </p>
            </div>
          </div>

          <VerifyEmailForm
            formatTime={formatTime}
            resendTimer={resendTimer}
            token={token}
            email={email!}
          />

          <Separator className="mt-6 mb-4 border-t border-slate-700 text-center" />

          <div className="flex items-center justify-center gap-2">
            <p className="text-slate-400 text-sm">Didn't receive the code?</p>
            <Button
              type="button"
              onClick={handleResendOtp}
              disabled={resendLoading || resendTimer > 0}
              variant="ghost"
              className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {resendLoading
                ? "Sending..."
                : resendTimer > 0
                ? `Resend in ${formatTime(resendTimer)}`
                : "Resend OTP"}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default VerifyEmailPage;
