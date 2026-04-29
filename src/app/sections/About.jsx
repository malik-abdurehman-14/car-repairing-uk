"use client";

import React from "react";
import Link from "next/link";
import { CgArrowLongRight } from "react-icons/cg";
import img from "/about-us.jpg";
import car1 from "/about-us-bg.png";
import Heading from "@/components/Heading";
import icon1 from "/about-icon1.png";
import icon2 from "/about-icon2.png";
import icon3 from "/about-icon3.png";
import icon4 from "/about-icon4.png";
import icon5 from "/about-icon5.png";
import icon6 from "/about-icon6.png";

function About() {
  const points = [
    { icon: icon1, text: "Miles Warranty" },
    {
      icon: icon6,
      text: "Vehicle Drop Off And Pickup",
    },
    { icon: icon3, text: "Coffee & Wi-Fi" },
    { icon: icon4, text: "Financing Available" },
    {
      icon: icon5,
      text: "Free Vacuum And Hand Car Wash",
    },
  ];
  return (
    <>
      <section className="bg-white xl:px-20 sm:px-8 px-5 sm:py-24 py-16 lg:pb-36 relative overflow-hidden">
        {/* CONTENT */}
        <div className="flex flex-col gap-6">
          <Heading title="ABOUT US" />
          <h3 className="lg:w-[60%] heading text-[60px] leading-snug">
            Total Car Care Solutions Designed to Keep You Moving
          </h3>
          <div className="flex lg:flex-row flex-col items-start md:gap-10 gap-5 mt-4">
            <div className="lg:w-[55%] w-full">
              <img
                className="lg:h-[700px] h-[300px] w-[100%] object-cover object-center"
                src={img}
                alt=""
              />
            </div>
            <div className="flex flex-col gap-5 lg:w-[45%] w-full">
              <p className="hidden sm:flex heading-autofixx sm:text-base text-sm text-gray-700 leading-loose">
                At Alliance Bodyshop, we specialize in delivering high-quality
                car repair and maintenance services with precision and care.
                From minor scratches to major accident repairs, our skilled
                technicians ensure every vehicle receives expert attention using
                modern tools and trusted techniques.
              </p>

              <p className="heading-autofixx border-l-4 border-red-600 sm:pl-10 pl-5 sm:text-xl text-lg text-gray-900">
                At Alliance Bodyshop, we believe every vehicle deserves
                professional care, transparency, and long-lasting repair
                solutions.
              </p>

              <p className="hidden sm:flex heading-autofixx sm:text-base text-sm text-gray-700 leading-loose">
                With years of hands-on experience and a customer-first approach,
                we focus on safety, performance, and appearance. Our commitment
                to quality workmanship ensures your car stays reliable,
                road-ready, and looking its best.
              </p>

              <Link
                href="/about-us"
                className="hidden sm:flex mt-3 heading-autofiix text-black hover:text-red-600 items-center gap-2 sm:text-base text-sm"
              >
                LEARN MORE <CgArrowLongRight />
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:absolute lg:bottom-36 grid lg:grid-cols-5 sm:grid-cols-3 grid-cols-2 lg:mt-0 mt-14 xl:px-10 z-50">
          {points.map((point, index) => (
            <div
              key={index}
              className="bg-white px-8 py-10 h-[250px] border border-gray-300 flex flex-col items-center gap-5 hover:border-t-4 hover:border-red-600"
            >
              <img src={point.icon} alt="" />
              <p className="heading-autofiix text-center text-gray-800 text-base">
                {point.text}
              </p>
            </div>
          ))}
        </div>

        {/* BACKGROUND IMAGE – TRUE BOTTOM */}
        <img
          className="hidden lg:flex absolute -bottom-24 right-0 pointer-events-none"
          src={car1}
          alt=""
        />
      </section>
    </>
  );
}

export default About;
