"use client";
import React from "react";
import { IoLocationSharp } from "react-icons/io5";
import { FaPhoneAlt } from "react-icons/fa";
import { IoMdTime } from "react-icons/io";


const Header = () => {
  return (
    <>
      <div className="flex justify-between bg-slate-700 py-3.5 px-80 w-full ">
        <div className="flex items-center gap-10">
          <p className="flex gap-3 items-center text-white text-sm font-semibold">
            <IoLocationSharp className="text-yellow-400" />
            1010 Avenue, Rumunduru, NY 10018 PH
          </p>

          <p className="flex gap-3 items-center text-white text-sm font-semibold">
            <FaPhoneAlt className="text-yellow-400" />
            09056166827
          </p>
        </div>

        <div>
          <p className="flex gap-3 items-center text-white text-sm font-semibold">
            <IoMdTime className="text-yellow-400 text-xl" />
            Mon-Sat , 8:00-18:00. Sunday Closed
          </p>
        </div>
      </div>
    </>
  );
};

export default Header;
