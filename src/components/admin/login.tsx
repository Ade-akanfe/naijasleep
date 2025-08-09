"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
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
import { SignInAccount } from "@/action/sign-in";

// Step 1 schema
const emailSchema = z.object({
  email: z.string().email("Enter a valid email"),
});

// Step 2 schema
const codeSchema = z.object({
  code: z.string().length(6, "Enter the 6-digit code"),
});

// Step 3 schema
const passwordSchema = z.object({
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function AuthPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [email, setEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const emailForm = useForm({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: "" },
  });

  const codeForm = useForm({
    resolver: zodResolver(codeSchema),
    defaultValues: { code: "" },
  });

  const passwordForm = useForm({
    resolver: zodResolver(passwordSchema),
    defaultValues: { password: "" },
  });

  const handleEmailSubmit = async (data: z.infer<typeof emailSchema>) => {
    setLoading(true);
    const res = await fetch("/api/send-code", {
      method: "POST",
      body: JSON.stringify({ email: data.email }),
      headers: { "Content-Type": "application/json" },
    });
    const result = await res.json();
    if (!res.ok) {
      toast.error(result.message || "Failed to send code");
      setLoading(false);
      return;
    }
    toast.success("Code sent to your email");
    setEmail(data.email);
    setStep(2);
    setLoading(false);
  };

  const handleCodeSubmit = async (data: z.infer<typeof codeSchema>) => {
    setLoading(true);
    const res = await fetch("/api/verify-code", {
      method: "POST",
      body: JSON.stringify({ email, code: data.code }),
      headers: { "Content-Type": "application/json" },
    });
    const result = await res.json();
    if (!res.ok) {
      toast.error(result.message || "Invalid code");
      setLoading(false);
      return;
    }
    toast.success("Code verified");
    setStep(3);
    setLoading(false);
  };

  const handlePasswordSubmit = async (data: z.infer<typeof passwordSchema>) => {
    setLoading(true);
    const formData = new FormData();
    formData.append("email", email);
    formData.append("password", data.password);

    const { message, success } = await SignInAccount(formData, true);

    if (!success) {
      toast.error(message);
      setLoading(false);
      return;
    }

    toast.success("Signed in successfully");
    setLoading(false);
  };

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
        {/* Welcome Section */}
        <div className="flex justify-center items-center lg:w-1/2 w-full text-center px-8 py-12">
          <div className="text-white max-w-lg">
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Welcome Back
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-lg md:text-xl mb-8"
            >
              Login to Admin Account
            </motion.p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex justify-center items-center w-full lg:w-3/5 p-6">
          <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">
            <h1 className="text-3xl font-bold text-purple-700 text-center mb-4">
              Sign In
            </h1>
            <p className="text-center text-gray-500 mb-6">Step {step} of 3</p>

            {step === 1 && (
              <Form {...emailForm}>
                <form
                  onSubmit={emailForm.handleSubmit(handleEmailSubmit)}
                  className="space-y-5"
                >
                  <FormField
                    control={emailForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter your email"
                            type="email"
                            className="py-6"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    className="w-full h-12"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? "Sending Code..." : "Send Code"}
                  </Button>
                </form>
              </Form>
            )}

            {step === 2 && (
              <Form {...codeForm}>
                <form
                  onSubmit={codeForm.handleSubmit(handleCodeSubmit)}
                  className="space-y-5"
                >
                  <FormField
                    control={codeForm.control}
                    name="code"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Verification Code</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter the 6-digit code"
                            maxLength={6}
                            className="py-6"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    className="w-full h-12"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? "Verifying..." : "Verify Code"}
                  </Button>
                </form>
              </Form>
            )}

            {step === 3 && (
              <Form {...passwordForm}>
                <form
                  onSubmit={passwordForm.handleSubmit(handlePasswordSubmit)}
                  className="space-y-5"
                >
                  <FormField
                    control={passwordForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input
                              placeholder="Enter your password"
                              type={showPassword ? "text" : "password"}
                              className="pr-10 py-6"
                              {...field}
                            />
                            <button
                              type="button"
                              className="absolute inset-y-0 right-3 text-gray-500"
                              onClick={() => setShowPassword(!showPassword)}
                            >
                              {showPassword ? (
                                <EyeOff size={18} />
                              ) : (
                                <Eye size={18} />
                              )}
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    className="w-full h-12"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? "Signing In..." : "Sign In"}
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
