"use client";

import { useEffect, useState } from "react";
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
import Image from "next/image";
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
  const supabase = createClient();
  const [codeAvaliable, setCodeAvaliable] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const accessToken = searchParams.get("code");
    const errors = searchParams.get("error");
    if (accessToken) {
      setCodeAvaliable(true);
      setShowResetForm(true);
    }
    if (errors) {
      setError(errors);
    }
  }, [searchParams]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        setIsVerified(true);
      } else {
        // router.push("/auth/reset-password?error=Invalid or expired reset link");
      }
      setLoading(false);
    });
  }, []);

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

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`,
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
          src="/images/logo.jpg"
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
            className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-6 rounded-xl transition"
          >
            Back to Reset Password
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex">
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: 1.1 }}
        transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0"
      >
        <Image
          src="https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg"
          alt="Auth Background"
          fill
          className="object-cover"
          priority
        />
      </motion.div>
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 flex flex-col lg:flex-row w-full">
        <div className="flex justify-center items-center lg:w-1/2 w-full text-center px-8 py-12">
          <div className="text-white max-w-lg">
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Reset Your Password
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-lg md:text-xl mb-8"
            >
              Can’t remember your password? No worries, we can help you reset
              it.
            </motion.p>
            <Link
              href="/auth"
              className="hidden lg:inline-block bg-white text-purple-700 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition"
            >
              Sign-in Instead
            </Link>
          </div>
        </div>
        <div className="flex justify-center items-center w-full lg:w-3/5 p-6">
          <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">
            <h1 className="text-2xl font-semibold text-center text-purple-700 mb-6">
              {showResetForm ? "Set New Password" : "Reset Password"}
            </h1>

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
                        <FormLabel>New Password</FormLabel>
                        <FormControl>
                          <Input type="password" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={passwordForm.control}
                    name="confirmPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Confirm Password</FormLabel>
                        <FormControl>
                          <Input type="password" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button className="w-full bg-purple-700" disabled={isLoading}>
                    {isLoading ? "Updating..." : "Update Password"}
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
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input type="email" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="text-right">
                    <Link
                      href="/auth"
                      className="text-sm text-black/60 hover:underline hover:text-black/80"
                    >
                      Sign-in instead
                    </Link>
                  </div>
                  <Button className="w-full bg-purple-700" disabled={isLoading}>
                    {isLoading ? "Sending..." : "Send Reset Email"}
                  </Button>
                </form>
              </Form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
