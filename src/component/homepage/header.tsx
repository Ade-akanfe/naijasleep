// import Image from "next/image";
// import Link from "next/link";
// import { MdArrowOutward } from "react-icons/md";

// const HomeHeader = () => {
//   return (
//     <div className="w-full bg-white flex justify-center items-center h-[6rem] rounded-l-[2rem]">
//       <header className="w-full xl:w-[90%] max-w-screen-[90%] py-6 px-4 sm:px-6 md:px-10 flex items-center justify-between h-full bg-white shadow-sm">
//         {/* Left: Logo + Sidebar Toggle */}
//         <div className="flex items-center gap-4 w-full justify-between">
//           {/* Sidebar (Mobile) */}
//           <button className="lg:hidden text-purple-700 focus:outline-none">
//             <svg
//               className="w-10 h-10"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth={2}
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M4 6h16M4 12h16M4 18h16"
//               />
//             </svg>
//           </button>

//           {/* Logo: Large Screens */}
//           <div className="hidden sm:flex items-center gap-3">
//             <Image
//               src="/images/logo.jpg"
//               width={60}
//               height={60}
//               className="object-contain rounded-full"
//               alt="SWITexas logo"
//             />
//             <span className="text-sm sm:text-base font-semibold text-purple-700 hidden md:inline">
//               Sleep and Wellness Institute of Texas
//             </span>
//           </div>

//           {/* Compact Logo: Mobile */}
//           <span className="text-base text-[20px] font-semibold text-purple-700 sm:hidden">
//             SWITexas
//           </span>
//         </div>

//         {/* Center: Navigation */}
//         <nav className="hidden md:flex gap-8 text-sm text-gray-700 font-semibold">
//           <Link href="#" className="hover:underline">
//             About
//           </Link>
//           <Link href="#" className="hover:underline">
//             Services
//           </Link>
//           <Link href="#" className="hover:underline">
//             Resources
//           </Link>
//           <Link href="#" className="hover:underline">
//             Contact
//           </Link>
//           <Link href="#" className="hover:underline">
//             Blog
//           </Link>
//         </nav>

//         {/* Right: Contact CTA */}
//         <div className="hidden sm:flex items-center">
//           <Link
//             href="#"
//             className="ml-4 px-4 py-2 text-white bg-purple-700 rounded-full hover:bg-purple-600 transition flex items-center text-sm font-semibold"
//           >
//             Book Appointment <MdArrowOutward className="ml-2" size={18} />
//           </Link>
//         </div>
//       </header>
//     </div>
//   );
// };

// export default HomeHeader;

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MdArrowOutward } from "react-icons/md";
import { IoCloseOutline } from "react-icons/io5";
import { usePathname } from "next/navigation";

const HomeHeader = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const pathname = usePathname();

  console.log(pathname);

  return (
    <div className="w-full bg-white flex justify-center items-center h-[6rem] rounded-l-[2rem] relative z-50">
      {/* Header */}
      <header className="w-full xl:w-[90%] max-w-screen-[90%] py-6 px-4 sm:px-6 md:px-10 flex items-center justify-between h-full bg-white">
        {/* Left: Logo + Sidebar Toggle */}
        <div className="flex items-center gap-4 w-full justify-between">
          {/* Sidebar Toggle Button */}
          <button
            onClick={() => setDrawerOpen(true)}
            className="lg:hidden text-purple-700 focus:outline-none"
          >
            <svg
              className="w-10 h-10"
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

          {/* Logo: Large Screens */}
          <div className="hidden sm:flex items-center gap-3">
            <Link href={"/"}>
              <Image
                src="/images/logo.jpg"
                width={60}
                height={60}
                className="object-contain rounded-full"
                alt="SWITexas logo"
              />
            </Link>
            <Link href={"/"}>
              <span className="text-sm sm:text-base font-semibold text-purple-700 hidden md:inline">
                Sleep and Wellness Institute of Texas
              </span>
            </Link>
          </div>

          <span className="font-bold sm:hidden text-purple-700 text-lg mr-1">
            <Image
              src="/images/logo.jpg"
              width={60}
              height={60}
              className="object-contain rounded-full"
              alt="SWITexas logo"
            />
          </span>

          {/* Compact Logo: Mobile */}
          <span className="text-base text-[20px] font-semibold text-purple-700 sm:hidden flex justify-center items-center">
            SWITexas
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-14 text-sm text-gray-700 font-semibold">
          <Link
            href="/about"
            className={`hover:underline ${
              pathname === "/about" && "text-purple-600"
            }`}
          >
            About
          </Link>
          <Link
            href="/services"
            className={`hover:underline ${
              pathname === "/services" && "text-purple-600"
            }`}
          >
            Services
          </Link>
          <Link
            href="/resources"
            className={`hover:underline ${
              pathname === "/resources" && "text-purple-600"
            }`}
          >
            Resources
          </Link>
          <Link
            href="/contact"
            className={`hover:underline ${
              pathname === "/contact" && "text-purple-600"
            }`}
          >
            Contact
          </Link>
          <Link
            href="/blog"
            className={`hover:underline ${
              pathname === "/blog" && "text-purple-600"
            }`}
          >
            Blog
          </Link>
        </nav>

        {/* CTA */}
        <div className="hidden sm:flex items-center min-w-[180px] ml-4">
          <Link
            href="#"
            className="ml-4 px-4 py-2 text-white bg-purple-700 rounded-full hover:bg-purple-600 transition flex items-center text-[14px] font-semibold"
          >
            Book Appointment
          </Link>
        </div>
      </header>

      {/* Side Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${
          drawerOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Close Button */}
        <div className="p-4 flex justify-between items-center border-b">
          <span className="font-bold text-purple-700 text-lg">
            <Image
              src="/images/logo.jpg"
              width={60}
              height={60}
              className="object-contain rounded-full"
              alt="SWITexas logo"
            />
          </span>
          <button
            onClick={() => setDrawerOpen(false)}
            className="text-purple-700"
          >
            <IoCloseOutline size={28} />
          </button>
        </div>

        {/* Drawer Navigation */}
        {/* Side Drawer */}
        <div
          className={`fixed top-0 left-0 h-full w-72 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 flex flex-col justify-between ${
            drawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Top: Close Button */}
          <div className="p-4 flex justify-between items-center border-b">
            <span className="font-bold text-purple-700 text-lg">
              <Image
                src="/images/logo.jpg"
                width={60}
                height={60}
                className="object-contain rounded-full"
                alt="SWITexas logo"
              />
            </span>
            <button
              onClick={() => setDrawerOpen(false)}
              className="text-purple-700"
            >
              <IoCloseOutline size={28} />
            </button>
          </div>

          {/* Middle: Navigation */}
          <nav className="flex flex-col gap-10 px-6 py-6 text-sm font-semibold text-gray-700">
            <Link
              href="/about"
              onClick={() => setDrawerOpen(false)}
              className="hover:text-purple-600"
            >
              About
            </Link>
            <Link
              href="#"
              onClick={() => setDrawerOpen(false)}
              className="hover:text-purple-600"
            >
              Services
            </Link>
            <Link
              href="#"
              onClick={() => setDrawerOpen(false)}
              className="hover:text-purple-600"
            >
              Resources
            </Link>
            <Link
              href="#"
              onClick={() => setDrawerOpen(false)}
              className="hover:text-purple-600"
            >
              Contact
            </Link>
            <Link
              href="#"
              onClick={() => setDrawerOpen(false)}
              className="hover:text-purple-600"
            >
              Blog
            </Link>
          </nav>

          {/* Bottom: Book Appointment Button */}
          <div className="p-6 border-t">
            <Link
              href="#"
              onClick={() => setDrawerOpen(false)}
              className=" text-center bg-purple-700 hover:bg-purple-600 text-white font-semibold py-3 rounded-full transition-all duration-300 text-sm flex justify-center "
            >
              Book Appointment <MdArrowOutward className="ml-2" size={18} />
            </Link>
          </div>
        </div>
      </div>

      {/* Backdrop */}
      {drawerOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setDrawerOpen(false)}
        />
      )}
    </div>
  );
};

export default HomeHeader;
