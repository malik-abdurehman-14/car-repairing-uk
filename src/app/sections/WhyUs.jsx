"use client";

import React from "react";
import { FaPlay } from "react-icons/fa";
import { TiTick } from "react-icons/ti";
import Heading from "@/components/Heading";
import img1 from "/why-us.jpg";
import img2 from "/why-us-video.jpg";

function WhyUs() {
  return (
    <>
      <section className="flex lg:flex-row flex-col items-center">
        {/* left-sdie */}
        <div className="bg-white lg:w-[50%] w-full xl:px-20 sm:px-8 px-5 py-10 flex flex-col gap-4">
          <Heading title="WHY US" />
          <h3 className="heading text-[60px] leading-snug">
            International quality standards
          </h3>
          <p className="heading-autofixx sm:text-base text-sm text-gray-700 leading-loose">
            At Alliance Bodyshop, we uphold the highest international standards
            in car repair and maintenance. From advanced tools to certified
            technicians, every service is designed to ensure precision,
            durability, and unmatched quality. Your vehicle is handled with
            care, ensuring safety and performance on the road.
          </p>
          <div className="flex flex-col gap-3 w-full mt-3">
            <div className="flex items-center gap-3 group">
              <div className="bg-gray-200 p-4 group-hover:bg-red-600 text-red-600 group-hover:text-white">
                <TiTick size={20} />
              </div>
              <p className="sm:text-base text-sm font-semibold text-gray-800">
                100% genuine auto parts
              </p>
            </div>
            <div className="flex items-center gap-3 group">
              <div className="bg-gray-200 p-4 group-hover:bg-red-600 text-red-600 group-hover:text-white">
                <TiTick size={20} />
              </div>
              <p className="sm:text-base text-sm font-semibold text-gray-800">
                Dealership quality repair
              </p>
            </div>
            <div className="flex items-center gap-3 group">
              <div className="bg-gray-200 p-4 group-hover:bg-red-600 text-red-600 group-hover:text-white">
                <TiTick size={20} />
              </div>
              <p className="sm:text-base text-sm font-semibold text-gray-800">
                Service contract & warranty plans
              </p>
            </div>
            <div className="flex items-center gap-3 group">
              <div className="bg-gray-200 p-4 group-hover:bg-red-600 text-red-600 group-hover:text-white">
                <TiTick size={20} />
              </div>
              <p className="sm:text-base text-sm font-semibold text-gray-800">
                Dedicated team providing genuine advice
              </p>
            </div>
          </div>
        </div>
        {/* right-side */}
        <div className="lg:w-[50%] w-full h-full">
          <img
            className="w-full lg:h-full h-[300px] object-cover"
            src={img1}
            alt=""
          />
          <div className="flex xl:flex-row flex-col h-full">
            <div className="relative xl:w-[30%] w-full cursor-pointer">
              <img
                className="w-full xl:h-full lg:h-[150px] h-[200px] object-cover"
                src={img2}
                alt=""
              />
              <p className="absolute inset-0 flex items-center justify-center text-white">
                <FaPlay size={40} />
              </p>
            </div>
            <div className="bg-[#0a4d8f] xl:w-[70%] w-full xl:h-[240px] h-[200px] flex items-center justify-center gap-10 px-6 py-4">
              <div className="flex flex-col items-center">
                <p className="font-extrabold font-serif red sm:text-[60px] text-[40px]">
                  10+
                </p>
                <p className="text-white text-center heading-autofiix text-xs">
                  YEARS IN BUSINESS
                </p>
              </div>
              <div className="border border-gray-400 h-20"></div>
              <div className="flex flex-col gap-4 items-center">
                <p className="font-extrabold font-serif red sm:text-[60px] text-[40px]">
                  98%
                </p>
                <p className="text-white text-center heading-autofiix text-xs">
                  HAPPY CUSTOMER
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default WhyUs;
