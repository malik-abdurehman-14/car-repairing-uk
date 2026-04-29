"use client";

import React from "react";
import { useState } from "react";
import Button from "@/components/Button";
import { CgArrowLongRight } from "react-icons/cg";
import { FaStar } from "react-icons/fa6";
import bg from "/testi-bg.png";
import Heading from "@/components/Heading";
import man from "/testi-img.png";
import client1 from "/testimonial-1.png";
import client2 from "/testimonial-2.png";
import client3 from "/testimonial-3.png";

function Testimonials() {
  const [active, setActive] = useState(0);

  const testimonials = [
    {
      text: "The staff is superb. Some of the best customer service I've ever experienced during a car repair.",
      name: "Scott Lisech",
      date: "25 Nov, 2025",
      img: client1,
    },
    {
      text: "Very professional team. They fixed my car quickly and explained everything clearly.",
      name: "John Carter",
      date: "12 Oct, 2025",
      img: client2,
    },
    {
      text: "The staff is superb. Some of the best customer service I've ever experienced during a car repair.",
      name: "Michael Smith",
      date: "01 Sep, 2025",
      img: client3,
    },
  ];

  return (
    <>
      {/* uper-section */}
      <section
        className="relative md:h-[80vh] h-auto bg-[#1e1e1e] xl:px-20 px-8 md:py-24 py-16"
        style={{ backgroundImage: `url(${bg})` }}
      >
        <div className="flex flex-col md:items-start items-center gap-6">
          <Heading title="TESTIMONIALS" />
          <div className="flex md:flex-row flex-col items-center justify-between gap-6 w-full">
            <h3 className="xl:w-[30%] sm:text-start text-center heading text-white text-[60px] leading-snug">
              What our customers say
            </h3>
            <div className="flex sm:flex-row flex-col items-center gap-8">
              <div className="flex flex-col gap-1">
                <h3 className="sm:text-sm text-xs font-extralight text-gray-100">
                  Alliance Bodyshop
                </h3>
                <div className="flex items-center gap-1 text-yellow-500">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />{" "}
                  <span className="underline text-gray-300 text-xs">
                    1157 Reviews
                  </span>
                </div>
              </div>
              <div>
                <Button
                  text="ADD YOUR REVIEW"
                  icon={CgArrowLongRight}
                  bg="bg-red-600"
                  hoverBg="bg-white"
                  textColor="text-white"
                  hoverTextColor="group-hover:text-black"
                  padding="py-4 px-6"
                  textSize="text-xs"
                  rounded="rounded-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* lower-section-testi-card */}
      <section className="bg-white pb-16">
        <section className="bg-white w-full z-30 xl:px-20 px-8">
          <div className="w-full xl:-mt-72 md:-mt-40 -mt-5 z-20 flex justify-center">
            <div className="w-[100%] flex items-center bg-white border-t-8 border-red-600 shadow-2xl xl:px-32 sm:px-8 px-5 py-16 relative">
              <div className="flex flex-col sm:items-start items-center gap-3 lg:w-[600px] md:w-[450px] w-auto">
                <div
                  key={active}
                  className="transition-all flex flex-col sm:items-start items-center duration-700 ease-in-out transform opacity-100 translate-x-0"
                >
                  <p className="testimonial text-black md:text-start text-center text-2xl">
                    "{testimonials[active].text}"
                  </p>

                  <p className="text-gray-800 heading-autofiix text-lg font-normal mt-5 mb-1">
                    {testimonials[active].name}
                  </p>

                  <p className="text-base font-normal mb-1 text-gray-500">
                    {testimonials[active].date}
                  </p>
                </div>
                <div className="flex items-center gap-4 mt-4">
                  {testimonials.map((item, index) => (
                    <div
                      key={index}
                      onClick={() => setActive(index)}
                      className="relative cursor-pointer"
                    >
                      <img
                        className={`w-[80px] hover:opacity-75 transition-all duration-300 ${
                          active === index ? "opacity-100" : "opacity-40"
                        }`}
                        src={item.img}
                        alt=""
                      />

                      {/* ACTIVE BADGE */}
                      {active === index && (
                        <div className="absolute -top-1 -left-1 text-white text-lg rounded-full font-extrabold flex items-center justify-center h-8 w-8 bg-red-600">
                          "
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <img
                className="hidden md:flex absolute xl:right-28 right-0 bottom-0"
                src={man}
                alt=""
              />
            </div>
          </div>
        </section>
      </section>
    </>
  );
}

export default Testimonials;
