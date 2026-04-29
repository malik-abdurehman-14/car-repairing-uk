"use client";

import React from "react";
import Heading from "@/components/Heading";
import img1 from "/brand-1.svg";
import img2 from "/brand-2.svg";
import img3 from "/brand-3.svg";
import img4 from "/brand-4.svg";
import img5 from "/brand-5.svg";
import img6 from "/brand-6.svg";
import img7 from "/brand-7.svg";
import img8 from "/brand-8.svg";
import img9 from "/brand-9.svg";

function Brands() {
  return (
    <>
      <section className="bg-white lg:py-24 py-16 xl:px-20 sm:px-8 px-5 flex flex-col gap-14 text-center items-center justify-center w-full">
        <div className="flex flex-col items-center gap-6">
          <Heading title="BRANDS WE SERVICE" />
          <h3 className="heading md:w-[450px] text-[60px] leading-snug text-center">
            We service all makes & models
          </h3>
          <p className="heading-autofixx md:w-[60%] text-base text-center text-gray-600">
            we service all major car brands and models with expert care and
            precision. From sedans to SUVs and luxury vehicles, our technicians
            are trained to handle modern and classic cars using brand-approved
            tools and techniques.
          </p>
        </div>
        <div className="flex sm:gap-8 gap-4 flex-wrap justify-center max-w-6xl group">
          <img
            className="cursor-pointer transition-all duration-300 hover:scale-105 sm:w-auto w-[150px]"
            src={img1}
            alt=""
          />
          <img
            className="cursor-pointer transition-all duration-300 hover:scale-105 sm:w-auto w-[150px]"
            src={img2}
            alt=""
          />
          <img
            className="cursor-pointer transition-all duration-300 hover:scale-105 sm:w-auto w-[150px]"
            src={img3}
            alt=""
          />
          <img
            className="cursor-pointer transition-all duration-300 hover:scale-105 sm:w-auto w-[150px]"
            src={img4}
            alt=""
          />
          <img
            className="cursor-pointer transition-all duration-300 hover:scale-105 sm:w-auto w-[150px]"
            src={img5}
            alt=""
          />
          <img
            className="cursor-pointer transition-all duration-300 hover:scale-105 sm:w-auto w-[150px]"
            src={img6}
            alt=""
          />
          <img
            className="cursor-pointer transition-all duration-300 hover:scale-105 sm:w-auto w-[150px]"
            src={img7}
            alt=""
          />
          <img
            className="cursor-pointer transition-all duration-300 hover:scale-105 sm:w-auto w-[150px]"
            src={img8}
            alt=""
          />
          <img
            className="cursor-pointer transition-all duration-300 hover:scale-105 sm:w-auto w-[150px]"
            src={img9}
            alt=""
          />
        </div>
      </section>
    </>
  );
}

export default Brands;
