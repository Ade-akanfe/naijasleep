import Image from "next/image";
import Link from "next/link";

import { MdArrowOutward } from "react-icons/md";

const HomeHeader = () => {
  return (
    <div className="w-full bg-white flex justify-center items-center h-[7rem] rounded-l-[2rem]">
      <header className="w-[100%] lg:w-[90%] py-6 px-6 sm:px-10 flex items-center justify-between h-full bg-white  shadow-l shadow-sm shadow-gray-200 ">
        <div className="flex w-full lg:w-[25%] justify-between lg:justify-start py-2">
          {/* Sidebar button for small screens */}
          <button className="lg:hidden text-purple-700 focus:outline-none">
            {/* Hamburger icon for sidebar */}
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          {/* Logo for large screens */}
          <div className="text-lg font-bold text-purple-700 hidden lg:flex items-center space-x-3 ">
            <Image
              src={"/images/logo.jpg"}
              height={300}
              width={300}
              className="h-20 w-20 object-contain"
              alt="SWITexas logo"
            />
            <span>Sleep and Wellness Institute of Texas</span>
          </div>

          {/* Compact Logo for small screens */}
          <span className="text-base font-semibold text-purple-600 lg:hidden">
            SWITexas
          </span>
        </div>

        <nav className="hidden lg:flex items-center justify-center gap-14  text-gray-700 w-[50%]">
          <Link href="#">What We Do</Link>
          <Link href="#">Our Programs</Link>
          <Link href="#">Work With Us</Link>
          <Link href="#">About</Link>
        </nav>
        <nav className="hidden lg:block w-w-[25%] justify-center">
          <Link
            href="#"
            className="ml-4 px-6 py-3 text-white bg-purple-700 rounded-full hover:bg-purple-400 transition flex justify-center items-center"
          >
            Contact Us <MdArrowOutward size={20} className="ml-1 " />
          </Link>
        </nav>
      </header>
    </div>
  );
};

export default HomeHeader;
