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

  return (
    <div className="relative z-50 flex h-[6rem] w-full items-center justify-center bg-white/90 backdrop-blur-sm md:justify-between lg:justify-center">
      {/* Header */}
      <header className="flex h-full w-full max-w-7xl items-center justify-between px-4 py-6 sm:px-6 md:px-6 lg:px-8">
        {/* Left: Logo + Sidebar Toggle */}
        <div className="flex w-full min-w-[80px] items-center justify-between gap-4 md:w-auto lg:w-full">
          {/* Sidebar Toggle Button */}
          <button
            onClick={() => setDrawerOpen(true)}
            className="lg:hidden text-emerald-700 focus:outline-none"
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
          <div className="hidden lg:flex items-center gap-3">
            <Link href={"/"}>
              <Image
                src="/naijasleep-logo.png"
                width={100}
                height={100}
                className="object-contain"
                alt="Center for Sleep and Wellness logo"
              />
            </Link>
            {/* <Link href={"/"} className="flex items-center gap-2">
              <span className="text-sm font-black tracking-tight text-emerald-700 sm:text-base">
                Center for Sleep and Wellness
              </span>
            </Link> */}
          </div>

          <span className="font-bold sm:hidden text-emerald-700 text-lg mr-1">
            <Link className="w-auto h-auto" href={"/"}>
              <Image
                src="/naijasleep-logo.png"
                width={100}
                height={100}
                className="object-contain"
                alt="Center for Sleep and Wellness logo"
              />
            </Link>
          </span>

          {/* Compact Logo: Mobile */}
          {/* <span className="text-base text-[20px] font-semibold text-emerald-700 sm:hidden flex justify-center items-center">
            <Link href={"/"} className="w-auto h-auto">
              Center for Sleep and Wellness
            </Link>
          </span> */}
        </div>

        {/* small screen devices with sm*/}
        <div className="hidden w-full sm:flex md:hidden justify-start items-center">
          <span className="font-bold text-emerald-700 text-lg mr-1">
            <Link className="w-auto h-auto" href={"/"}>
              <Image
                src="/naijasleep-logo.png"
                width={100}
                height={100}
                className="object-contain "
                alt="Center for Sleep and Wellness logo"
              />
            </Link>
          </span>
        </div>

        {/* Tablet screen image logo */}
        <div className="hidden md:flex lg:hidden w-full justify-center  items-center gap-3">
          <Link href={"/"}>
            <Image
              src="/naijasleep-logo.png"
              width={100}
              height={100}
              className="object-contain"
              alt="Center for Sleep and Wellness logo"
            />
          </Link>
          {/* <Link href={"/"}>
            <span className="text-sm sm:text-base font-semibold text-emerald-700 hidden md:inline">
              Center for Sleep and Wellness
            </span>
          </Link> */}
        </div>

        {/* Desktop Nav */}
        <nav className="hidden gap-10 text-sm md:text-base lg:text-lg font-semibold text-slate-700 lg:flex">
          <Link
            href="/"
            className={`hover:underline ${
              pathname === "/" && "text-emerald-600"
            }`}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`hover:underline ${
              pathname === "/about" && "text-emerald-600"
            }`}
          >
            About
          </Link>
          <Link
            href="/services"
            className={`hover:underline ${
              pathname === "/services" && "text-emerald-600"
            }`}
          >
            Services
          </Link>
          <Link
            href="/resources"
            className={`hover:underline ${
              pathname === "/resources" && "text-emerald-600"
            }`}
          >
            Resources
          </Link>
          <Link
            href="/contact"
            className={`hover:underline ${
              pathname === "/contact" && "text-emerald-600"
            }`}
          >
            Contact
          </Link>
          <Link
            href="/blog"
            className={`hover:underline ${
              pathname === "/blog" && "text-emerald-600"
            }`}
          >
            Blog
          </Link>
        </nav>

        {/* CTA */}
        <div className="hidden sm:flex items-center min-w-[180px] ml-4 ">
          <Link
            href="/bookings"
            className="ml-4 flex items-center rounded-full bg-gradient-to-r from-emerald-600 to-green-500 px-4 py-2 text-[14px] font-semibold text-white shadow-md shadow-emerald-200 transition hover:-translate-y-0.5"
          >
            Book Appointment
          </Link>
        </div>
      </header>

      {/* Side Drawer */}
      <div
        className={`fixed top-0 left-0 h-auto w-72 bg-white shadow-sm transform transition-transform duration-300 ease-in-out z-50 ${
          drawerOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Close Button */}
        <div className="p-4 flex justify-between items-center border-b">
          <span className="font-bold text-emerald-700 text-lg">
            <Image
              src="/naijasleep-logo.png"
              width={60}
              height={60}
              className="object-contain"
              alt="Center for Sleep and Wellness logo"
            />
          </span>
          <button
            onClick={() => setDrawerOpen(false)}
            className="text-emerald-700"
          >
            <IoCloseOutline size={28} />
          </button>
        </div>

        {/* Drawer Navigation */}
        {/* Side Drawer */}
        <div
          className={`fixed top-0 left-0 h-auto w-72 bg-white shadow-sm transform transition-transform duration-300 ease-in-out z-50 flex flex-col justify-between ${
            drawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Top: Close Button */}
          <div className="p-4 flex justify-between items-center border-b">
            <Link href={"/"} className="w-auto h-auto">
              <span className="font-bold text-emerald-700 text-lg">
                <Image
                  src="/naijasleep-logo.png"
                  width={60}
                  height={60}
                  className="object-contain"
                  alt="Center for Sleep and Wellness logo"
                />
              </span>
            </Link>
            <button
              onClick={() => setDrawerOpen(false)}
              className="text-emerald-700"
            >
              <IoCloseOutline size={28} />
            </button>
          </div>

          {/* Middle: Navigation */}
          <nav className="flex flex-col gap-10 px-6 py-6 text-sm font-semibold text-gray-700">
            <Link
              href="/"
              onClick={() => setDrawerOpen(false)}
              className={`hover:underline ${
                pathname === "/" && "text-emerald-600"
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={() => setDrawerOpen(false)}
              className={`hover:underline ${
                pathname === "/about" && "text-emerald-600"
              }`}
            >
              About
            </Link>
            <Link
              href="/services"
              onClick={() => setDrawerOpen(false)}
              className={`hover:underline ${
                pathname === "/services" && "text-emerald-600"
              }`}
            >
              Services
            </Link>
            <Link
              href="/resources"
              onClick={() => setDrawerOpen(false)}
              className="hover:text-emerald-600"
            >
              Resources
            </Link>
            <Link
              href="/contact"
              onClick={() => setDrawerOpen(false)}
              className={`hover:underline ${
                pathname === "/contact" && "text-emerald-600"
              }`}
            >
              Contact
            </Link>
            <Link
              href="/blog"
              onClick={() => setDrawerOpen(false)}
              className={`hover:underline ${
                pathname === "/blog" && "text-emerald-600"
              }`}
            >
              Blog
            </Link>
          </nav>

          {/* Bottom: Book Appointment Button */}
          <div className="p-6 border-t">
            <Link
              href="/bookings"
              onClick={() => setDrawerOpen(false)}
              className=" text-center bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 rounded-full transition-all duration-300 text-sm flex justify-center "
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

