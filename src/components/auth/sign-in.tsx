"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { useEffect, useState } from "react";
import { Eye, EyeOff, Lock, Mail, ShieldCheck, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { SignInAccount } from "@/action/sign-in";
import { MdVideocam, MdHealthAndSafety, MdArrowForward } from "react-icons/md";

// Validation schema
const signInSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type SignInFormValues = z.infer<typeof signInSchema>;

export default function SignInPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setMessage(params.get("message"));
  }, []);

  useEffect(() => {
    if (message) {
      toast.success(message);
      const url = new URL(window.location.href);
      url.searchParams.delete("message");
      window.history.replaceState({}, "", url.toString());
      setMessage(null);
    }
  }, [message]);

  const form = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: SignInFormValues) => {
    setLoading(true);
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value as string);
    });

    const result = await SignInAccount(formData);

    if (result && !result.success) {
      toast.error(result.message || "Failed to sign in. Please verify your credentials.");
      setLoading(false);
      return;
    }
  };

  return (
    <div className="w-full py-8 sm:py-12 md:py-16 px-4 sm:px-6 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl border border-slate-100 bg-white grid lg:grid-cols-12 min-h-[620px]"
      >
        {/* â”€â”€ Left Column: Brand & Benefits â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <div className="lg:col-span-5 bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 p-8 sm:p-12 text-white flex flex-col justify-between relative overflow-hidden">
          {/* Ambient Glows */}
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
              <span>Patient Portal</span>
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                Welcome Back to{" "}
                <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-100 bg-clip-text text-transparent">
                  Restful Sleep
                </span>
              </h1>
              <p className="text-emerald-100/80 text-sm sm:text-base leading-relaxed mt-3">
                Log in to securely manage your appointments, review sleep study reports,
                and access your tailored wellness journey.
              </p>
            </div>

            <div className="space-y-3.5 pt-2">
              <div className="flex items-start gap-3 text-xs sm:text-sm text-emerald-100/90">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>1-on-1 virtual telehealth visits with certified doctors</span>
              </div>
              <div className="flex items-start gap-3 text-xs sm:text-sm text-emerald-100/90">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Encrypted access to diagnostic test reports &amp; treatment plans</span>
              </div>
              <div className="flex items-start gap-3 text-xs sm:text-sm text-emerald-100/90">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Zero travel â€” complete care from anywhere in Nigeria</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-8 border-t border-emerald-800/60 mt-8">
            <p className="text-xs text-emerald-200/70">
              Don&apos;t have an account yet?
            </p>
            <Link
              href="/auth/create-account"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-white hover:text-emerald-300 transition-colors mt-1"
            >
              <span>Create your patient account</span>
              <MdArrowForward className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* â”€â”€ Right Column: Form â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center bg-white">
          {/* Top Auth Switcher Pills */}
          <div className="flex items-center gap-2 p-1.5 bg-slate-100/80 rounded-2xl mb-8 w-fit">
            <span className="px-5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-emerald-700 text-white shadow-sm">
              Sign In
            </span>
            <Link
              href="/auth/create-account"
              className="px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 hover:text-emerald-700 transition-colors"
            >
              Create Account
            </Link>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Sign in to Center for Sleep and Wellness
            </h2>
            <p className="text-slate-500 text-sm mt-1.5">
              Enter your login credentials to access your patient dashboard.
            </p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              {/* Email Field */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Email Address
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input
                          placeholder="name@example.com"
                          type="email"
                          autoComplete="email"
                          className="pl-11 h-12 rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500 text-sm"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage className="text-xs text-rose-500" />
                  </FormItem>
                )}
              />

              {/* Password Field */}
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-center justify-between">
                      <FormLabel className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Password
                      </FormLabel>
                      <Link
                        href="/auth/reset-password"
                        className="text-xs text-emerald-700 hover:text-emerald-800 font-semibold hover:underline"
                      >
                        Forgot password?
                      </Link>
                    </div>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input
                          placeholder="Enter your password"
                          type={showPassword ? "text" : "password"}
                          autoComplete="current-password"
                          className="pl-11 pr-11 h-12 rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500 text-sm"
                          {...field}
                        />
                        <button
                          type="button"
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-1"
                          onClick={() => setShowPassword(!showPassword)}
                          aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </FormControl>
                    <FormMessage className="text-xs text-rose-500" />
                  </FormItem>
                )}
              />

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-12 text-sm font-bold bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl shadow-md shadow-emerald-700/20 hover:shadow-lg transition-all duration-200 disabled:opacity-60 cursor-pointer mt-2"
              >
                {loading ? "Authenticating..." : "Sign In to Portal"}
              </Button>
            </form>
          </Form>

          {/* Privacy & Security Note */}
          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Encrypted &amp; confidential patient access</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

