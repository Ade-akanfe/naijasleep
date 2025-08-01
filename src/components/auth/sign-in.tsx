"use client";

import Image from "next/image";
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
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { SignInAccount } from "@/action/sign-in";

// Validation schema
const signInSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type SignInFormValues = z.infer<typeof signInSchema>;

export default function AuthPage() {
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
      // set the url to remove the message after showing it
      const url = new URL(window.location.href);
      url.searchParams.delete("message");
      window.history.replaceState({}, "", url.toString());
      setMessage(null); // Clear message after showing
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
    // convert to formData
    setLoading(true);
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value as string);
    });

    const { message, success } = await SignInAccount(formData);

    if (!success) {
      toast.error(message);
      setLoading(false);
      return;
    }
    toast.success("sign-in successful");
    setLoading(false);
    // API call here
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex">
      {/* Background Image */}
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
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Main Layout */}
      <div className="relative z-10 flex flex-col lg:flex-row w-full">
        {/* Left Section (Welcome Message) */}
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
              Login to continue and explore better sleep solutions.
            </motion.p>

            {/* Create Account Button for Desktop */}
            <Link
              href="/auth/create-account"
              className="hidden lg:inline-block bg-white text-purple-700 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition"
            >
              Create Account
            </Link>
          </div>
        </div>

        {/* Right Section (Sign-In Form) */}
        <div className="flex justify-center items-center w-full lg:w-3/5 p-6">
          <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">
            <h1 className="text-3xl font-bold text-purple-700 text-center mb-4">
              Sign In
            </h1>
            <p className="text-center text-gray-500 mb-6">
              Welcome back! Please login to continue.
            </p>

            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-5"
              >
                {/* Email */}
                <FormField
                  control={form.control}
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

                {/* Password */}
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            placeholder="Enter your password"
                            type={showPassword ? "text" : "password"}
                            {...field}
                            className="pr-10 py-6"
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

                {/* Forgot Password */}
                <div className="text-right">
                  <Link
                    href={"/auth/reset-password"}
                    className="text-sm text-purple-600 hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </Link>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={loading == true}
                  className="w-full bg-purple-700 hover:bg-purple-800 h-12 text-lg disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {loading ? "Signing In..." : "Sign In"}
                </Button>
              </form>
            </Form>

            {/* Sign Up Link */}
            <p className="text-center text-gray-600 mt-4">
              Don’t have an account?{" "}
              <Link
                href={"/auth/create-account"}
                className="text-purple-700 hover:underline cursor-pointer"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
