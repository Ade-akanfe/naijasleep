"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { FaFacebookF, FaTwitter, FaInstagram, FaTiktok } from "react-icons/fa";
import Link from "next/link";

// ✅ Form Schema
const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  message: z.string().min(5, "Message must be at least 5 characters"),
});

type FormData = z.infer<typeof formSchema>;

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data: FormData) => {
    console.log("Form Data:", data);
    alert("Message Sent Successfully!");
  };

  return (
    <main className="bg-gray-50 w-full flex flex-col items-center">
      {/* Header */}

      {/* Contact Section */}
      <section className="w-full xl:w-[90%] flex flex-col md:flex-row justify-between items-start px-6 lg:px-12 py-12 gap-10">
        {/* LEFT: Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 bg-white rounded-xl shadow-sm p-8"
        >
          <h2 className="text-3xl font-bold text-emerald-700 mb-6">
            Get in Touch
          </h2>
          <p className="text-gray-600 mb-6 text-lg">
            We’d love to hear from you! Whether you have questions or need
            assistance, we’re here for you.
          </p>
          <ul className="space-y-4 text-gray-700 text-lg">
            <li>
              <strong>Office Phone:</strong>{" "}
              <a href="tel:+2347084332261" className="text-emerald-700 hover:underline">
                07084332261
              </a>
            </li>
            <li>
              <strong>Office:</strong>{" "}
              <span className="text-emerald-700">
                No. 7 Dakala Street, Off Parakou Crescent, Wuse Zone 2,
                FCT, Abuja, Nigeria
              </span>
            </li>
            <li>
              <strong>Email:</strong>{" "}
              <a
                href="mailto:admin@naijasleep.com"
                className="text-emerald-700 hover:underline"
              >
                admin@naijasleep.com
              </a>
              {" | "}
              <a
                href="mailto:naijasleep16@gmail.com"
                className="text-emerald-700 hover:underline"
              >
                naijasleep16@gmail.com
              </a>
            </li>
            <li className="flex gap-4 mt-6">
              <Link
                href="https://web.facebook.com/profile.php?id=61597003922852"
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 hover:text-emerald-900 text-2xl transition"
              >
                <FaFacebookF />
              </Link>
              <Link
                href="https://x.com/dr4_sleep?t=alJrQjNGvuK2SIEJVFJTYQ&s=09"
                aria-label="Twitter"
                className="text-emerald-700 hover:text-emerald-900 text-2xl transition"
              >
                <FaTwitter />
              </Link>
              <Link
                href="https://www.tiktok.com/@sleepnaija"
                aria-label="TikTok"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 hover:text-emerald-900 text-2xl transition"
              >
                <FaTiktok />
              </Link>
              <Link
                href="https://www.instagram.com/sleepdoc22/?igsh=MXd5YWM2Yzh4d2xsMw%3D%3D&utm_source=qr"
                aria-label="Instagram"
                className="text-emerald-700 hover:text-emerald-900 text-2xl transition"
              >
                <FaInstagram />
              </Link>
            </li>
          </ul>
        </motion.div>

        {/* RIGHT: Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 bg-white rounded-xl shadow-sm p-8"
        >
          <h2
            className="text-3xl font-bold text-emerald-700 mb-6"
            id="contact-form"
          >
            Send Us a Message
          </h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Name Field */}
            <div>
              <Input
                {...register("name")}
                placeholder="Your Name"
                className="h-14 shadow-md text-lg placeholder-gray-500"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <Input
                {...register("email")}
                placeholder="Your Email"
                className="h-14 shadow-md text-lg placeholder-gray-500"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Message Field */}
            <div>
              <Textarea
                {...register("message")}
                placeholder="Your Message"
                className="h-36 shadow-md text-lg placeholder-gray-500"
              />
              {errors.message && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.message.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full h-14 text-lg bg-emerald-700 hover:bg-emerald-800"
            >
              Send Message
            </Button>
          </form>
        </motion.div>
      </section>
    </main>
  );
}
