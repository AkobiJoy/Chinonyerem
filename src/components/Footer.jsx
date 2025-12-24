import Image from 'next/image';
import React from 'react'
import { FaLinkedin } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaGooglePlusG } from "react-icons/fa";
import { FaAngleRight } from "react-icons/fa";



const Footer = () => {
  return (
    <>
      <footer className="bg-slate-700 py-10 px-80">
        <div className="flex items-center gap-30">
          <div className="bg-slate-800 py-13 px-20 flex flex-col rounded text-white">
            <h1 className="text-3xl mb-3">signup for email alerts</h1>
            <p className="text-lg">stay current with our latest insight</p>
            <div className="flex items-center gap-3 mt-10">
              <input
                className="bg-white text-black py-3 px-2 rounded border-none focus:outline-none w-60"
                type="text"
                placeholder="enter email here"
              />
              <button className="flex gap-1 items-center cursor-pointer bg-yellow-400 text-black py-3 px-8 rounded">
                Submit <FaAngleRight />
              </button>
            </div>
          </div>

          <div className="flex gap-50 items-center text-white">
            <ul className="flex flex-col gap-4 text-lg">
              <li>Contact Us</li>
              <li>FAQ</li>
              <li>Privacy Policy</li>
              <li>Terms of Use</li>
              <li>Global Office</li>
              <li>Local Office</li>
            </ul>

            <ul className="flex flex-col gap-7 text-sm font-bold ">
              <li className="flex items-center gap-2">
                <FaLinkedin className="py-2 px-2 bg-slate-800 rounded text-4xl " />{" "}
                Linkedin
              </li>
              <li className="flex items-center gap-2">
                <FaTwitter className="py-2 px-2 bg-slate-800 rounded text-4xl " />{" "}
                Twitter
              </li>
              <li className="flex items-center gap-2">
                <FaFacebookF className="py-2 px-2 bg-slate-800 rounded text-4xl " />
                Facebook
              </li>
              <li className="flex items-center gap-2">
                <FaGooglePlusG className="py-2 px-2 bg-slate-800 rounded text-4xl " />
                Google+
              </li>
            </ul>
          </div>
        </div>
      </footer>
      <div className="bg-slate-800 flex items-center justify-between px-5 lg:px-80 py-6 text-white">
             <Image
                    className="rounded"
                    src="/images/logo-light.png"
                    alt="Company Logo"
                    width={100}
                    height={100}
                    priority
                  />
        <p> Copyright 2025 Elix inc.</p>
        <p>Designed by Nonyes Fashion</p>
      </div>
    </>
  );
}

export default Footer