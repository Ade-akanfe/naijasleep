import Link from "next/link";
import { FaFacebookF, FaTwitter, FaInstagram, FaTiktok } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-slate-950 px-6 pt-16 text-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 lg:flex-row">
        <div className="w-full space-y-4 lg:w-2/3">
          <h2 className="text-2xl font-bold text-emerald-300">
            Center for Sleep and Wellness
          </h2>
          <p className="text-sm text-emerald-100/80">
            Sleep care, recovery, and everyday wellness support.
          </p>
          <p className="text-sm leading-relaxed text-gray-300">
            Center for Sleep and Wellness helps patients build healthier
            routines around better sleep, stress reduction, and sustainable
            wellbeing. We provide thoughtful, evidence-based care and practical
            support for long-term health.
          </p>
        </div>

        <div className="w-full space-y-4 lg:w-1/3">
          <h3 className="text-lg font-semibold text-white">Get Updated</h3>
          <p className="text-sm text-gray-400">
            Stay ahead in your wellness journey with expert tips and offers.
          </p>

          <form className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Type your emailâ€¦"
              className="w-full flex-grow rounded-full bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-500 transition focus:outline-none focus:ring-2 focus:ring-emerald-300"
            />
            <button
              type="submit"
              className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-medium text-white transition hover:bg-emerald-400"
            >
              Subscribe
            </button>
          </form>

          <div className="mt-4 flex gap-4 text-xl">
            <Link
              href="https://web.facebook.com/profile.php?id=61597003922852"
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF className="transition hover:text-emerald-300" />
            </Link>
            <Link
              href="https://x.com/dr4_sleep?t=alJrQjNGvuK2SIEJVFJTYQ&s=09"
              aria-label="Twitter"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaTwitter className="transition hover:text-emerald-300" />
            </Link>
            <Link
              href="https://www.instagram.com/sleepdoc22/?igsh=MXd5YWM2Yzh4d2xsMw%3D%3D&utm_source=qr"
              target="_blank"
              aria-label="Instagram"
              rel="noopener noreferrer"
            >
              <FaInstagram className="transition hover:text-emerald-300" />
            </Link>
            <Link
              href="https://www.tiktok.com/@sleepnaija"
              target="_blank"
              aria-label="TikTok"
              rel="noopener noreferrer"
            >
              <FaTiktok className="transition hover:text-emerald-300" />
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-6 w-full max-w-7xl border-t border-gray-700 py-5 text-center text-sm text-gray-500">
        Â© {new Date().getFullYear()} Center for Sleep and Wellness. All rights
        reserved.
      </div>
    </footer>
  );
};

export default Footer;
