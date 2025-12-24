"use client";
import BackgroundVideo from "@/components/BackgroundVideo";
import React from "react";
import Link from "next/link";
import { FaAngleDoubleRight } from "react-icons/fa";
import { ImQuotesLeft } from "react-icons/im";
import { TbCapStraight } from "react-icons/tb";
import Image from "next/image";

const AboutJoy = () => {
  return (
    <div>
      <BackgroundVideo title="About Us">
        <Link href="/" className="home-breadcrumb">
          <span>Home</span>
          <FaAngleDoubleRight className="text-3xl" />
        </Link>
      </BackgroundVideo>

      <section className="py-18 w-full bg-gray-50">
        <div className="mx-88 shadow-lg">
          <div className="flex w-full h-84.5">
            <div className="">
              <Image
                className="w-97.5 h-full object-cover rounded-l-lg"
                src="/images/2.jpeg"
                alt="image"
                width={900}
                height={900}
              />
            </div>

            <div className="flex-1 bg-white p-8 py-10 flex flex-col gap-5 rounded-r-lg">
              <h1 className="font-bold text-slate-800 text-2xl">
                Message From CEO
              </h1>

              <p className="mt-2 text-slate-600">
                Elixir co-operates with clients in solving the hardest problems
                they face in their businesses—and the world. We do this by
                channeling the diversity of our people and their thinking.
              </p>
              <p>SIGNED.</p>
              <p className="text-slate-800">Akobi Joy Chinonyerem</p>
              <p className="text-slate-600">UK office</p>
            </div>
          </div>
        </div>
      </section>

      <div className="flex flex-col gap-6 justify-center items-center text-center bg-gray-50">
        <h1 className="text-4xl font-bold text-slate-800">Company Overview</h1>
        <p className="w-15 h-1 bg-slate-900 items-center rounded"></p>
      </div>

      <section className="py-10 px-88 bg-gray-50">
        <div className="bg-white py-8 px-8 shadow-lg rounded-lg flex flex-col gap-8">
          <h1 className="text-text-slate-800 font-bold text-xl">
            Earning the right
          </h1>
          <p className="text-slate-600">
            As a first order business consulting firm, we help companies,
            foundations and individuals make a difference. Our work gets to the
            heart of the matter. We break silos because it takes more than any
            one check or policy or letter to tackle big issues like economic
            security, human rights or climate sustainability. We prescribe a
            custom formula of advocacy, collaboration, investment, philanthropy,
            policy and new ways of doing business in order to help you make
            progress.
          </p>
          <div className="text-slate-800 flex justify-center items-center gap-4">
            <ImQuotesLeft className="text-6xl text-gray-400" />
            <div className="flex flex-col text-slate-800 text-xl">
              <span>
                But how do we do it? We like to call it earning the right,
              </span>
              <span>walking the talk and playing the game …</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-20 text-slate-600">
            <p className="">
              Elixir serves to help people with creative ideas succeed. Our
              platform empowers millions of people — from individuals and local
              artists to entrepreneurs shaping the world’s most iconic
              businesses — to share their stories and create an impactful,
              stylish, and easy-to-manage online presence. The Cambridge office
              is the home of the Risk management practice. We work to assure the
              safe performance of complex critical systems; develop safety
              leadership and culture; manage safety
            </p>

            <p>
              and risk in high-hazard industries; understand complex project
              risks, measure and report risk performance. We work across a wide
              range of industries and public sector organizations that include
              upstream and downstream oil and gas; rail and road transportation;
              construction; and gas utilities and distribution. We work
              worldwide in Europe, Middle East and Asia, Africa and South
              America based out of our offices in Cambridge, UK and Milan,
              Italy.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-10 pb-30 px-88">
        <div className="flex flex-col gap-6 justify-center items-center text-center bg-gray-50">
          <h1 className="text-4xl font-bold text-slate-800">
            Global leadership
          </h1>
          <p className="w-15 h-1 bg-slate-900 items-center rounded"></p>
        </div>

        <div className="grid grid-cols-3 gap-6 mt-10">
          <div>
            <Image
              src="/images/1.jpeg"
              alt="Gallery image 1"
              width={400}
              height={400}
              className="w-full h-56 object-cover object-top rounded-t-lg"
            />
            <div className="flex flex-col gap-1 py-5 px-5">
              <p className="text-slate-800 font-bold text-xl">Reenal Scott</p>
              <p className="text-xs text-slate-600 pb-6">Advertising Consultant</p>
              <p className="text-slate-600 text-sm">
                Reenal Scott is the Founder and CEO of Elixir, which he started
                from his dorm room in 2013 with 3 people only.
              </p>
            </div>
          </div>

          <div>
            <Image
              src="/images/2.jpeg"
              alt="Gallery image 2"
              width={400}
              height={400}
              className="w-full h-56 object-cover rounded-t-lg"
            />

            <div className="flex flex-col gap-1 py-5 px-5">
              <p className="text-slate-800 font-bold text-xl">Reenal Scott</p>
              <p className="text-xs text-slate-600 pb-6">Advertising Consultant</p>
              <p className="text-slate-600 text-sm">
                Reenal Scott is the Founder and CEO of Elixir, which he started
                from his dorm room in 2013 with 3 people only.
              </p>
            </div>
          </div>

          <div>
            <Image
              src="/images/3.jpeg"
              alt="Gallery image 3"
              width={400}
              height={400}
              className="w-full h-56 object-cover object-top rounded-t-lg"
            />

            <div className="flex flex-col gap-1 py-5 px-5">
              <p className="text-slate-800 font-bold text-xl">Reenal Scott</p>
              <p className="text-xs text-slate-600 pb-6">Advertising Consultant</p>
              <p className="text-slate-600 text-sm">
                Reenal Scott is the Founder and CEO of Elixir, which he started
                from his dorm room in 2013 with 3 people only.
              </p>
            </div>
                  </div>
                  

          <div>
            <Image
              src="/images/44.jpeg"
              // src="/"
              alt="Gallery image 4"
              width={400}
              height={400}
              className="w-full h-56 object-cover object-top rounded-t-lg"
            />
            <div className="flex flex-col gap-1 py-5 px-5">
              <p className="text-slate-800 font-bold text-xl">Reenal Scott</p>
              <p className="text-xs text-slate-600 pb-6">Advertising Consultant</p>
              <p className="text-slate-600 text-sm">
                Reenal Scott is the Founder and CEO of Elixir, which he started
                from his dorm room in 2013 with 3 people only.
              </p>
            </div>
                  </div>
                  

          <div>
            <Image
              src="/images/hh.jpeg"
              alt="Gallery image 5"
              width={400}
              height={400}
              className="w-full h-56 object-cover  rounded-t-lg"
            />
            <div className="flex flex-col gap-1 py-5 px-5">
              <p className="text-slate-800 font-bold text-xl">Reenal Scott</p>
              <p className="text-xs text-slate-600 pb-6">Advertising Consultant</p>
              <p className="text-slate-600 text-sm">
                Reenal Scott is the Founder and CEO of Elixir, which he started
                from his dorm room in 2013 with 3 people only.
              </p>
            </div>
                  </div>
                  

          <div>
            <Image
              src="/images/jay.jpeg"
              alt="Gallery image 6"
              width={400}
              height={400}
              className="w-full h-56 object-cover rounded-t-lg"
            />

            <div className="flex flex-col gap-1 py-5 px-5">
              <p className="text-slate-800 font-bold text-xl">Reenal Scott</p>
              <p className="text-xs text-slate-600 pb-6">Advertising Consultant</p>
              <p className="text-slate-600 text-sm">
                Reenal Scott is the Founder and CEO of Elixir, which he started
                from his dorm room in 2013 with 3 people only.
              </p>
            </div>
          </div>
        </div>
          </section>
          
          <section className="bg-slate-800 py-14">
              <div className="flex gap-6 items-center justify-between text-center px-88">
                  <p className="text-white text-3xl font-bold">If you have any query related investment... we are available 247</p>
                  <button className="bg-white rounded-full border-none py-3 px-7 cursor-pointer text-xs font-bold text-black">Contact Us</button>
              </div>
          </section>
    </div>
  );
};

export default AboutJoy;
