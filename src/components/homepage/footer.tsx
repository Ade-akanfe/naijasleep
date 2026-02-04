import Link from "next/link";
import { FaFacebookF, FaTwitter, FaInstagram, FaTiktok } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white w-full px-6 pt-16 flex justify-center items-center flex-col">
      {/* Main Content */}
      <div className="w-full xl:w-[80%] flex flex-col lg:flex-row gap-12">
        {/* Left Column: Logo, Intro, Description */}
        <div className="w-full lg:w-2/3 space-y-4">
          <h2 className="text-2xl font-bold">
            Sleep and Wellness Institute of Texas
          </h2>
          <p className="text-sm text-gray-400">
            Treatment for sleep disorders and weight maintenance
          </p>
          <p className="text-sm text-gray-300 leading-relaxed">
            Sleep & Weight Institute of Texas provides top-notch comprehensive
            clinical care for all categories of sleep disorders, as well as
            medically supervised treatment for weight disorders and lifestyle
            management. Our team of fellowship-trained doctors, certified
            medical technicians, and support staff offer comfortable and
            evidence-based treatments. Contact us today!
          </p>
        </div>

        {/* Right Column: Newsletter & Socials */}
        <div className="w-full lg:w-1/3 space-y-4">
          <h3 className="text-lg font-semibold">Get Updated</h3>
          <p className="text-sm text-gray-400">
            Stay ahead in your wellness journey with our exclusive tips and
            offers.
          </p>

          {/* Newsletter Form */}
          <form className="flex flex-col sm:flex-row gap-3 mt-2">
            <input
              type="email"
              placeholder="Type your email…"
              className="px-4 py-3 rounded-full w-full sm:w-auto flex-grow 
               text-sm text-gray-900 placeholder-gray-500 
                bg-white 
               focus:outline-none focus:ring-2 
               transition duration-200"
            />
            <button
              type="submit"
              className="bg-purple-700 hover:bg-purple-600 text-white px-6 py-3 rounded-full 
               font-medium text-sm transition duration-200"
            >
              Subscribe
            </button>
          </form>

          {/* Social Links */}
          <div className="flex gap-4 mt-4 text-xl">
            <Link
              href="https://www.facebook.com/switexas/"
              aria-label="Facebook"
            >
              <FaFacebookF className="hover:text-purple-500 transition" />
            </Link>
            <Link
              href="https://x.com/dr4_sleep?t=alJrQjNGvuK2SIEJVFJTYQ&s=09"
              aria-label="Twitter"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaTwitter className="hover:text-purple-500 transition" />
            </Link>
            <Link
              href="https://www.instagram.com/sleepdoc22/?igsh=MXd5YWM2Yzh4d2xsMw%3D%3D&utm_source=qr"
              target="_blank"
              aria-label="Instagram"
              rel="noopener noreferrer"
            >
              <FaInstagram className="hover:text-purple-500 transition" />
            </Link>
            <Link
              href="#"
              target="_blank"
              aria-label="TikTok"
              rel="noopener noreferrer"
            >
              <FaTiktok className="hover:text-purple-500 transition" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Note */}
      {/* <div className="border-t border-gray-700 mt-6 text-center text-sm text-gray-500 w-full py-5">
        © 2025 Sleep and Wellness Institute of Texas. All rights reserved.
      </div> */}
      <div className="border-t border-gray-700 mt-6 text-center text-sm text-gray-500 w-full py-5">
        © {new Date().getFullYear()} Sleep and Wellness Institute of Texas. All
        rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
