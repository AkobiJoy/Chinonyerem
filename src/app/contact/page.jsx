import Link from "next/link";
import React from "react";
import {
  FaAngleDoubleRight,
  FaFacebookSquare,
  FaGooglePlusSquare,
  FaLinkedin,
} from "react-icons/fa";
import { FaSquareTwitter } from "react-icons/fa6";

const ContactJoy = () => {
  return (
    <>
      <div className="contactImg">
        <div className="text-white flex flex-col mx-80 justify-center text-left h-full gap-6">
          <h1 className="font-bold text-5xl">Contact</h1>
          <div className="flex gap-4">
            <Link
              href="/"
              className="flex items-center gap-6 text-2xl hover:underline">
              Home <FaAngleDoubleRight className="text-2xl" />
            </Link>
            <p>Contact</p>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 flex gap-20 justify-center items-start px-80 py-20">
        <div className="bg-white py-5 px-10 rounded flex flex-col gap-4">
          <h1 className="text-2xl font-bold text-slate-800">
            Melbourne Office
          </h1>
          <p>121 King Street, Melbourne 1200, Australia</p>
        </div>

        <div className="bg-white py-5 px-10 rounded flex flex-col gap-4">
          <h1 className="text-2xl font-bold text-slate-800">Sydney Office</h1>
          <p>62 Collins Street West, Sydney 3000, Australia</p>
        </div>

        <div className="bg-white py-5 px-10 rounded flex flex-col gap-4">
          <h1 className="text-2xl font-bold text-slate-800">Socials</h1>
          <div className="flex gap-4 text-3xl mt-2">
            <p>
              <FaLinkedin />
            </p>
            <p>
              <FaSquareTwitter />
            </p>
            <p>
              <FaFacebookSquare />
            </p>
            <p>
              <FaGooglePlusSquare />
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 py-8">
        <div className="bg-white flex flex-col gap-4 mx-80 my-20 p-10 rounded">
          <p>Write to us</p>
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-gray-300 h-8 p-2 outline-none rounded"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border border-gray-300 h-8 p-2 outline-none rounded"
          />

          <div className="h-52 w-full border border-gray-300 p-2 outline-none rounded">
            <input
              type="text"
              placeholder="Enter your description here....."
              className=" w-full max-h-min outline-none "
            />
          </div>
          <button
            type="submit"
            className="bg-slate-800 py-3 px-10 text-xs font-bold rounded text-white w-fit cursor-pointer">
            Send Now
          </button>
        </div>
      </div>
    </>
  );
};

export default ContactJoy;
