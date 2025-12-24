"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { RiArrowDropDownLine } from "react-icons/ri";

const Navbar = () => {
  const pathname = usePathname(); // Get current path
  return (
    <>
      <nav className="bg-white flex justify-between items-center px-5 lg:px-80 py-4 shadow-md sticky top-0 w-full z-50">
        <div className="flex gap-8 items-center">
          <Image
            className="rounded"
            src="/images/logo-dark.png"
            alt="Company Logo"
            width={100}
            height={100}
            priority
          />
          <Link href="/">
            <p className="flex items-center cursor-pointer font-semibold text-slate-700">
              Home <RiArrowDropDownLine />
            </p>
          </Link>
          {" | "}
          <Link
            href="/about"
            className={pathname === "/about-joy" ? "active" : ""}>
            About Us
          </Link>
          {" | "}
          <p className="flex items-center cursor-pointer font-semibold text-slate-700">
            Element <RiArrowDropDownLine />{" "}
          </p>

          {" | "}
          <Link
            href="/contact"
            className={`cursor-pointer font-semibold text-slate-700 ${
              pathname === "/contact-joy" ? "active" : ""
            }`}>
            Contact
          </Link>
        </div>

        <button className="cursor-pointer text-xs font-bold text-slate-800 border py-2 px-5 rounded-full hover:bg-slate-800 hover:text-white  border-slate-800">
          Purchase
        </button>
      </nav>
    </>
  );
};

export default Navbar;
