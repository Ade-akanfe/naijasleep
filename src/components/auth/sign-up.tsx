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
import { useState } from "react";
import { Eye, EyeOff, User, Mail, Lock, ShieldCheck, CheckCircle2 } from "lucide-react";
import { createAccount } from "@/action/sign-up";
import { toast } from "sonner";
import { MdArrowForward } from "react-icons/md";

// Validation schema
const signUpSchema = z
  .object({
    name: z.string().min(2, "Full name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

type SignUpFormValues = z.infer<typeof signUpSchema>;

export default function CreateAccountPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState<boolean>(false);

  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: SignUpFormValues) => {
    setLoading(true);
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value as string);
    });

    const result = await createAccount(formData);

    if (result && !result.success) {
      toast.error(result.message || "Failed to create account. Please try again.");
      setLoading(false);
      return;
    }

    setLoading(false);
    toast.success("Account created successfully. Kindly check your email to verify.");
  };

  return (
    <div className="w-full py-8 sm:py-12 md:py-16 px-4 sm:px-6 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl border border-slate-100 bg-white grid lg:grid-cols-12 min-h-[660px]"
      >
        {/* ── Left Column: Brand & Benefits ──────────────────────── */}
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
              <span>🇳🇬</span>
              <span>Patient Registration</span>
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                Your Journey to{" "}
                <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-100 bg-clip-text text-transparent">
                  Restful Sleep
                </span>{" "}
                Starts Here
              </h1>
              <p className="text-emerald-100/80 text-sm sm:text-base leading-relaxed mt-3">
                Register in less than a minute to book virtual consultations with board-certified
                sleep physicians and start feeling energized again.
              </p>
            </div>

            <div className="space-y-3.5 pt-2">
              <div className="flex items-start gap-3 text-xs sm:text-sm text-emerald-100/90">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>100% online care from Lagos, Abuja, or anywhere across Nigeria</span>
              </div>
              <div className="flex items-start gap-3 text-xs sm:text-sm text-emerald-100/90">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Personalized clinical plans for apnea, insomnia, &amp; snoring</span>
              </div>
              <div className="flex items-start gap-3 text-xs sm:text-sm text-emerald-100/90">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Encrypted medical portal for your health privacy</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-8 border-t border-emerald-800/60 mt-8">
            <p className="text-xs text-emerald-200/70">
              Already have an account?
            </p>
            <Link
              href="/auth"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-white hover:text-emerald-300 transition-colors mt-1"
            >
              <span>Sign in to your portal</span>
              <MdArrowForward className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* ── Right Column: Form ──────────────────────────────────── */}
        <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center bg-white">
          {/* Top Auth Switcher Pills */}
          <div className="flex items-center gap-2 p-1.5 bg-slate-100/80 rounded-2xl mb-8 w-fit">
            <Link
              href="/auth"
              className="px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 hover:text-emerald-700 transition-colors"
            >
              Sign In
            </Link>
            <span className="px-5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-emerald-700 text-white shadow-sm">
              Create Account
            </span>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Create your account
            </h2>
            <p className="text-slate-500 text-sm mt-1.5">
              Enter your information below to register as a new patient.
            </p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              {/* Full Name */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Full Name
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input
                          placeholder="e.g. Babatunde Adeleke"
                          type="text"
                          autoComplete="name"
                          className="pl-11 h-12 rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500 text-sm"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage className="text-xs text-rose-500" />
                  </FormItem>
                )}
              />

              {/* Email Address */}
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

              {/* Password */}
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Password
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input
                          placeholder="Create a password (min 6 characters)"
                          type={showPassword ? "text" : "password"}
                          autoComplete="new-password"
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

              {/* Confirm Password */}
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Confirm Password
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input
                          placeholder="Re-enter your password"
                          type={showConfirmPassword ? "text" : "password"}
                          autoComplete="new-password"
                          className="pl-11 pr-11 h-12 rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500 text-sm"
                          {...field}
                        />
                        <button
                          type="button"
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-1"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                        >
                          {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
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
                {loading ? "Creating Account..." : "Create Patient Account"}
              </Button>
            </form>
          </Form>

          {/* Privacy & Security Note */}
          <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Encrypted &amp; HIPAA-compliant medical privacy</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
