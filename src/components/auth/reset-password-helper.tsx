"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { createClient } from "@/utils/supabase/client";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";

const emailSchema = z.object({
  email: z.string().email("Enter a valid email address"),
});

const passwordSchema = z
  .object({
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type EmailFormValues = z.infer<typeof emailSchema>;
type PasswordFormValues = z.infer<typeof passwordSchema>;

export default function ResetPasswordPageHelper() {
  const [isLoading, setIsLoading] = useState(false);
  const [showResetForm, setShowResetForm] = useState(false);
  const searchParams = useSearchParams();
  const [_, setError] = useState<string | null>(null);
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [codeAvaliable, setCodeAvaliable] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    const verifyResetLink = async () => {
      const code = searchParams.get("code");
      const tokenHash = searchParams.get("token_hash");
      const recoveryType = searchParams.get("type");
      const hashParams = new URLSearchParams(window.location.hash.slice(1));
      const errorDescription =
        searchParams.get("error_description") ??
        searchParams.get("error") ??
        hashParams.get("error_description") ??
        hashParams.get("error");

      if (errorDescription) {
        setError(errorDescription);
        setCodeAvaliable(true);
        setIsVerified(false);
        setLoading(false);
        return;
      }

      if (tokenHash && recoveryType === "recovery") {
        setCodeAvaliable(true);
        setLoading(true);

        const { error } = await supabase.auth.verifyOtp({
          token_hash: tokenHash,
          type: "recovery",
        });

        if (!isActive) return;

        if (error) {
          setError(error.message);
          setIsVerified(false);
        } else {
          setIsVerified(true);
          setShowResetForm(true);
        }
        setLoading(false);
        return;
      }

      const hashAccessToken = hashParams.get("access_token");
      const hashRefreshToken = hashParams.get("refresh_token");

      if (
        hashParams.get("type") === "recovery" &&
        hashAccessToken &&
        hashRefreshToken
      ) {
        setCodeAvaliable(true);
        setLoading(true);

        const { error } = await supabase.auth.setSession({
          access_token: hashAccessToken,
          refresh_token: hashRefreshToken,
        });

        if (!isActive) return;

        if (error) {
          setError(error.message);
          setIsVerified(false);
        } else {
          setIsVerified(true);
          setShowResetForm(true);
        }
        setLoading(false);
        return;
      }

      if (code) {
        setCodeAvaliable(true);
        setLoading(true);

        const { data: existingSession } = await supabase.auth.getSession();

        if (!isActive) return;

        if (existingSession.session) {
          setIsVerified(true);
          setShowResetForm(true);
          setLoading(false);
          return;
        }

        const { error } = await supabase.auth.exchangeCodeForSession(code);

        if (!isActive) return;

        if (error) {
          setError(error.message);
          setIsVerified(false);
        } else {
          setIsVerified(true);
          setShowResetForm(true);
        }
        setLoading(false);
        return;
      }

      const { data } = await supabase.auth.getSession();
      if (!isActive) return;

      setIsVerified(Boolean(data.session));
      setLoading(false);
    };

    void verifyResetLink();

    return () => {
      isActive = false;
    };
  }, [searchParams, supabase]);

  const emailForm = useForm<EmailFormValues>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: "" },
  });

  const passwordForm = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  const sendResetEmail = async ({ email }: EmailFormValues) => {
    setIsLoading(true);

    const appUrl = (
      process.env.NEXT_PUBLIC_APP_URL ?? "https://www.naijasleep.com"
    ).replace(/\/$/, "");

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${appUrl}/auth/reset-password`,
    });

    setIsLoading(false);

    if (error) {
      toast.error(error.message);
    } else {
      toast.success("If this email is registered, a reset link has been sent.");
      emailForm.reset();
    }
  };

  const handleNewPassword = async ({ password }: PasswordFormValues) => {
    setIsLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setIsLoading(false);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Password updated!");
      router.push("/auth");
    }
  };

  const ClickedReset = () => {
    setShowResetForm(false);
    setError(null);
    emailForm.reset();
    passwordForm.reset();
    router.push("/auth/reset-password");
    window.location.reload();
  };

  if (loading && codeAvaliable) {
    return (
      <div className="flex justify-center items-center h-screen bg-white">
        <motion.img
          src="/naijasleep-logo.png"
          alt="Company Logo"
          className="w-24 h-24"
          initial={{ scale: 0.9, opacity: 0.5 }}
          animate={{ scale: 1.1, opacity: 1 }}
          transition={{
            duration: 1,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      </div>
    );
  }

  if (!isVerified && codeAvaliable) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4 text-center">
        <div className="bg-white rounded-2xl shadow-md p-8 max-w-md w-full">
          <h1 className="text-2xl font-bold text-red-600 mb-4">
            Invalid or Expired Link
          </h1>
          <p className="text-gray-600 mb-6">
            The link you used is either invalid or has expired. Please try
            again.
          </p>
          <Button
            onClick={ClickedReset}
            className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2 px-6 rounded-xl transition"
          >
            Back to Reset Password
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full py-8 sm:py-12 md:py-16 px-4 sm:px-6 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl border border-slate-100 bg-white grid lg:grid-cols-12 min-h-[560px]"
      >
        {/* Left Column: Brand Info */}
        <div className="lg:col-span-5 bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 p-8 sm:p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-emerald-600/25 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 py-1.5 px-3.5 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
              {/* <span>ðŸ‡³ðŸ‡¬</span> */}
              <span>Account Security</span>
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                {showResetForm ? "Create New Password" : "Reset Your Password"}
              </h1>
              <p className="text-emerald-100/80 text-sm sm:text-base leading-relaxed mt-3">
                {showResetForm
                  ? "Enter a strong new password below to secure your patient account."
                  : "Can't remember your password? Enter your email address and we'll send you a secure recovery link."}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-sm text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
              Your patient privacy is fully encrypted and protected under healthcare privacy standards.
            </div>
          </div>

          <div className="relative z-10 pt-8 border-t border-emerald-800/60 mt-8">
            <Link
              href="/auth"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-white hover:text-emerald-300 transition-colors"
            >
              <span>Back to Sign In</span>
            </Link>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center bg-white">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              {showResetForm ? "Set New Password" : "Recover Password"}
            </h2>
            <p className="text-slate-500 text-sm mt-1.5">
              {showResetForm
                ? "Choose a secure password of at least 6 characters."
                : "We will email you a secure link to reset your account credentials."}
            </p>
          </div>

          {showResetForm ? (
            <Form {...passwordForm}>
              <form
                onSubmit={passwordForm.handleSubmit(handleNewPassword)}
                className="space-y-5"
              >
                <FormField
                  control={passwordForm.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        New Password
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="Enter your new password"
                          className="h-12 rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500 text-sm"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-xs text-rose-500" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={passwordForm.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Confirm New Password
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="Confirm your new password"
                          className="h-12 rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500 text-sm"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-xs text-rose-500" />
                    </FormItem>
                  )}
                />
                <Button
                  className="w-full h-12 text-sm font-bold bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl shadow-md shadow-emerald-700/20 transition-all duration-200 disabled:opacity-60 cursor-pointer"
                  disabled={isLoading}
                >
                  {isLoading ? "Updating Password..." : "Update Password"}
                </Button>
              </form>
            </Form>
          ) : (
            <Form {...emailForm}>
              <form
                onSubmit={emailForm.handleSubmit(sendResetEmail)}
                className="space-y-5"
              >
                <FormField
                  control={emailForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Registered Email
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="name@example.com"
                          className="h-12 rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500 text-sm"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-xs text-rose-500" />
                    </FormItem>
                  )}
                />
                <div className="flex items-center justify-between text-xs pt-1">
                  <Link
                    href="/auth"
                    className="text-emerald-700 hover:text-emerald-800 font-semibold hover:underline"
                  >
                    Remember your password? Sign In
                  </Link>
                </div>
                <Button
                  className="w-full h-12 text-sm font-bold bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl shadow-md shadow-emerald-700/20 transition-all duration-200 disabled:opacity-60 cursor-pointer"
                  disabled={isLoading}
                >
                  {isLoading ? "Sending Recovery Link..." : "Send Reset Email"}
                </Button>
              </form>
            </Form>
          )}
        </div>
      </motion.div>
    </div>
  );
}

