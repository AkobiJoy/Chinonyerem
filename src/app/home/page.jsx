"use client";

import Image from "next/image";
import React from "react";
import { FaAngleRight } from "react-icons/fa";
import { FaChartBar } from "react-icons/fa";
import { FaRegLightbulb } from "react-icons/fa";
import { IoNotifications } from "react-icons/io5";
import { RiCustomerService2Fill } from "react-icons/ri";
import { RiTeamLine } from "react-icons/ri";
import { BiMessageRoundedDots } from "react-icons/bi";
import { GiFastArrow } from "react-icons/gi";
import { FaLongArrowAltRight } from "react-icons/fa";

import ReactPlayer from "react-player";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Hero = () => {
  return (
    <>
      <section className="relative w-full overflow-hidden">
        <Swiper
          // loop
          navigation={true}
          modules={[Autoplay, Navigation]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          className=" w-full">
          <SwiperSlide>
            <div
              data-aos="zoom-in"
              className="imagebg text-white relative h-screen w-full">
              <div
                data-aos="fade-up"
                className="flex flex-col justify-center items-start h-full gap-5 px-5 lg:px-80">
                <h1 className="text-7xl font-black ">Growth Partners</h1>
                <p>
                  We look forward to help you in taking your company to new
                  height.
                </p>
                <div className="flex items-center gap-5 ">
                  <button className="px-2 py-1.5 bg-slate-900 text-white rounded flex items-center gap-1 cursor-pointer">
                    Read More <FaAngleRight />
                  </button>
                  <button className="px-2 py-1.5 bg-yellow-400 text-black rounded flex items-center gap-1 cursor-pointer">
                    Contact Us <FaAngleRight />
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div
              data-aos="zoom-in"
              className="heroimg2 text-white relative h-screen w-full">
              <div
                data-aos="fade-up"
                className="flex flex-col justify-center items-start h-full gap-5 px-5 lg:px-80">
                <h1 className="text-7xl font-black ">Growth Partners</h1>
                <p>
                  We look forward to help you in taking your company to new
                  height.
                </p>
                <div className="flex items-center gap-5 ">
                  <button className="px-2 py-1.5 bg-slate-900 text-white rounded flex items-center gap-1 cursor-pointer">
                    Read More <FaAngleRight />
                  </button>
                  <button className="px-2 py-1.5 bg-yellow-400 text-black rounded flex items-center gap-1 cursor-pointer">
                    Contact Us <FaAngleRight />
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div
              data-aos="zoom-in"
              className="heroimg text-white relative h-screen w-full">
              <div
                data-aos="fade-up"
                className="flex flex-col justify-center items-start h-full gap-5 px-5 lg:px-80">
                <h1 className="text-7xl font-black ">Growth Partners</h1>
                <p>
                  We look forward to help you in taking your company to new
                  height.
                </p>
                <div className="flex items-center gap-5 ">
                  <button className="px-2 py-1.5 bg-slate-900 text-white rounded flex items-center gap-1 cursor-pointer">
                    Read More <FaAngleRight />
                  </button>
                  <button className="px-2 py-1.5 bg-yellow-400 text-black rounded flex items-center gap-1 cursor-pointer">
                    Contact Us <FaAngleRight />
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div
              data-aos="zoom-in"
              className="slide4 text-white relative h-screen w-full">
              <div
                data-aos="fade-up"
                className="flex flex-col justify-center items-start h-full gap-5 px-5 lg:px-80">
                <h1 className="text-7xl font-black ">Growth Partners</h1>
                <p>
                  We look forward to help you in taking your company to new
                  height.
                </p>
                <div className="flex items-center gap-5 ">
                  <button className="px-2 py-1.5 bg-slate-900 text-white rounded flex items-center gap-1 cursor-pointer">
                    Read More <FaAngleRight />
                  </button>
                  <button className="px-2 py-1.5 bg-yellow-400 text-black rounded flex items-center gap-1 cursor-pointer">
                    Contact Us <FaAngleRight />
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>

        {/* <div data-aos="zoom-in" className="heroimg text-white">
          <div
            data-aos="fade-up"
            className="flex flex-col justify-center items-start h-full gap-5 px-5 lg:px-80">
            <h1 className="text-7xl font-black ">Growth Partners</h1>
            <p>
              We look forward to help you in taking your company to new height.
            </p>
            <div className="flex items-center gap-5 ">
              <button className="px-2 py-1.5 bg-slate-900 text-white rounded flex items-center gap-1 cursor-pointer">
                Read More <FaAngleRight />
              </button>
              <button className="px-2 py-1.5 bg-yellow-400 text-black rounded flex items-center gap-1 cursor-pointer">
                Contact Us <FaAngleRight />
              </button>
            </div>
          </div>
        </div> */}
      </section>

      <section className="intro py-25 px-80 ">
        <div className="flex flex-col gap-6 justify-center items-center text-center">
          <h1 className="text-4xl font-bold text-slate-800">
            Welcome to Akobi Tech World
          </h1>
          <p className="flex flex-col gap-1.5 text-gray-600">
            Get expert consultancy and support with Elixir, an advisory
            <span>firm that stand by your side always.</span>
          </p>
          <p className="w-15 h-1 bg-slate-900 items-center rounded"></p>
        </div>

        <div className="flex mt-10 items-center justify-between gap-10  text-gray-600 ">
          <div className="flex flex-col gap-3 justify-center items-center text-center">
            <p className="text-3xl text-slate-800 border border-gray-500 rounded-full p-8 bg-gray-100">
              <FaChartBar />
            </p>
            <p>Business Consulting</p>
            <p>
              Solution for every business related problems, readily and
              skillfully.
            </p>
          </div>

          <div className="flex flex-col gap-3 justify-center items-center text-center">
            <p className="text-3xl text-slate-800 border border-gray-500 rounded-full p-8 bg-gray-100">
              <IoNotifications />
            </p>

            <p>Risk Management</p>
            <p>
              Calculate every possible risk in your business, take control over
              them.
            </p>
          </div>

          <div className="flex flex-col gap-3 justify-center items-center text-center">
            <p className="text-3xl text-slate-800 border border-gray-500 rounded-full p-8 bg-gray-100">
              <FaRegLightbulb />
            </p>
            <p>Market Research</p>
            <p>
              Know the market before taking any step, reduce risks before you
              go.
            </p>
          </div>

          <div className="flex flex-col gap-3 justify-center items-center text-center">
            <p className="text-3xl text-slate-800 border border-gray-500 rounded-full p-8 bg-gray-100">
              <RiCustomerService2Fill />
            </p>
            <p>Quality Services</p>
            <p>
              Experience unparalleled service, from beginning to final
              construction.
            </p>
          </div>
        </div>

        <div className=" w-full h-[50vh] relative flex my-20 justify-center items-center mx-auto ">
          <Image
            className="rounded"
            src="/images/lap.jpeg"
            alt="Hand image"
            fill
            style={{ objectFit: "fill" }}
          />
        </div>

        <div className="flex items-center justify-center text-center gap-20 text-gray-600">
          <div>
            <p className="flex items-center gap-3 text-left justify-center font-bold text-2xl text-slate-800">
              <RiTeamLine className="text-slate-900 " /> Awesome Team
            </p>
            <p>
              Before talking destination, we shine a spotlight across your
              organization to fully understand it.
            </p>
          </div>

          <div>
            <p className="flex items-center gap-3 text-left justify-center font-bold text-2xl text-slate-800">
              {" "}
              <BiMessageRoundedDots className="text-slate-900 " />
              Excellent Support
            </p>
            <p>
              If you face any trouble, you can always let our dedicated support
              team help you. They are ready for you 24/7.
            </p>
          </div>

          <div>
            <p className="flex items-center gap-3 text-left justify-center font-bold text-2xl text-slate-800">
              {" "}
              <GiFastArrow className="text-slate-900 " />
              Faster Performance
            </p>
            <p>
              We develop a systematic well-ordered process of analysis, from
              concept through implementation.
            </p>
          </div>
        </div>
      </section>

      {/* <section className="py-25 px-80 mx-auto flex flex-col justify-center items-center">
        <div className="flex w-full max-w-5xl">

          <div className="flex-1 bg-gray-400 rounded-tl p-6">
            <p className="font-semibold text-lg">Business Consulting</p>
            <p className="mt-2">
              As one of the world’s largest accountancy networks, elixir helps a
              diverse range of clients with a diverse range of needs. This is
              especially true of our Advisory Practice, which provides corporate
              finance and transaction services, business restructuring.
            </p>
            <p className="mt-4 font-medium cursor-pointer">Learn more</p>
          </div>

 
          <div className="flex-1">
            <Image
              className="rounded-tr object-cover"
              src="/images/1.jpeg"
              alt="image"
              width={800}
              height={400}
            />
          </div>
        </div>

        <div className="flex w-full max-w-5xl">

          <div className="flex-1">
            <Image
              className="object-cover"
              src="/images/1.jpeg"
              alt="image"
              width={800}
              height={400}
            />
          </div>
          

          <div className="flex-1 bg-gray-400 rounded-bl p-6">
            <p className="font-semibold text-lg">Business Consulting</p>
            <p className="mt-2">
              As one of the world’s largest accountancy networks, elixir helps a
              diverse range of clients with a diverse range of needs. This is
              especially true of our Advisory Practice, which provides corporate
              finance and transaction services, business restructuring.
            </p>
            <p className="mt-4 font-medium cursor-pointer">Learn more</p>
          </div>
        </div>
      </section> */}

      <section className="py-24 w-full bg-gray-100">
        <h1 className="text-center text-slate-800 font-bold text-4xl mb-5">
          OUR SERVICES
        </h1>
        <p className="w-24 h-1 bg-slate-800 mx-auto mb-10 rounded"></p>
        <div className="mx-auto max-w-7xl flex flex-col shadow-lg">
          {/* Row 1 */}
          <div className="flex w-full h-[450px] ">
            {/* Text */}

            <div className="flex-1 bg-white p-8 flex flex-col justify-center ">
              <p className="font-bold text-slate-800 text-2xl">Business Consulting</p>
              <p className="mt-2">
                As one of the world’s largest accountancy networks, elixir helps
                a diverse range of clients with a diverse range of needs. This
                is especially true of our Advisory Practice, which provides
                corporate finance and transaction services, business
                restructuring.
              </p>
              <p className="flex items-center gap-2 hover:underline mt-4 font-medium cursor-pointer self-start text-left text-slate-800">
                Learn more <FaLongArrowAltRight />
              </p>
            </div>

            {/* Image */}
            <div className="flex-1">
              <Image
                className="w-[610px] h-full object-top rounded-tr"
                src="/images/1.jpeg"
                alt="image"
                width={1600}
                height={900}
              />
            </div>
          </div>

          {/* Row 2 */}
          <div className="flex w-full h-[450px]">
            {/* Image */}
            <div className="flex-1">
              <Image
                className="w-[610px] h-full object-top"
                src="/images/3.jpeg"
                alt="image"
                width={1600}
                height={900}
              />
            </div>

            <div className="flex-1 bg-white p-8 flex flex-col justify-center">
              <p className="font-bold text-slate-800 text-2xl">Tax consulting</p>

              <p className="mt-2">
                Elixir serves clients across the country and around the world as
                they navigate an increasingly complex tax landscape. Our tax
                professionals draw on deep experience and industry-specific
                knowledge to deliver clients the insights and innovation they
                need.
              </p>

              <p className="flex items-center gap-2 hover:underline mt-4 font-medium cursor-pointer self-start text-left text-slate-800">
                Learn more <FaLongArrowAltRight />
              </p>
            </div>
          </div>
          <div className="flex w-full h-[450px] ">
            {/* Text */}
            <div className="flex-1 bg-white p-8 flex flex-col justify-center">
              <p className="font-bold text-slate-800 text-2xl">Advisory</p>
              <p className="mt-2">
                As one of the world’s largest accountancy networks, elixir helps
                a diverse range of clients with a diverse range of needs. This
                is especially true of our Advisory Practice, which provides
                corporate finance and transaction services, business
                restructuring.
              </p>
              <p className="flex items-center gap-2 hover:underline mt-4 font-medium cursor-pointer self-start text-left text-slate-800">
                Learn more <FaLongArrowAltRight />
              </p>
            </div>

            {/* Image */}
            <div className="flex-1">
              <Image
                className="w-[610px] h-full object-top rounded-br"
                src="/images/jay.jpeg"
                alt="image"
                width={1600}
                height={900}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
