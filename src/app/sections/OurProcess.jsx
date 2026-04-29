"use client";

import React from "react";
import Heading from "@/components/Heading";
import bgCar from "/home-bg-2.webp";
import car2 from "/car-object-2.webp";
import { IoCarSportOutline } from "react-icons/io5";
import { MdOutlineCarCrash, MdElectricCar } from "react-icons/md";
import { PiCertificate } from "react-icons/pi";

function OurProcess() {
  const points = [
    {
      icon: IoCarSportOutline,
      title: "Book Appointment",
      desc: "Car lorem quisque sodales the varius vestibulum felis.",
    },
    {
      icon: MdOutlineCarCrash,
      title: "Bring your Vehicle",
      desc: "Car lorem quisque sodales the varius vestibulum felis.",
    },
    {
      icon: MdElectricCar,
      title: "Get the Vehicle Repaired",
      desc: "Car lorem quisque sodales the varius vestibulum felis.",
    },
    {
      icon: PiCertificate,
      title: "Ready for Deliver",
      desc: "Car lorem quisque sodales the varius vestibulum felis.",
    },
  ];

  return (
    <>
      <section className="relative bg-white lg:py-20 py-16 xl:px-20 sm:px-8 px-5 flex flex-col items-center w-full">
        {/* Heading */}
        <div className="flex flex-col items-center gap-6 text-center sm:mb-14 mb-9">
          <Heading title="HOW WE WORK" />
          <h3 className="heading md:w-[450px] text-[60px] leading-snug">
            Our Process
          </h3>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 max-w-6xl justify-center gap-6">
          {points.map((item, index) => {
            const Icon = item.icon;
            const isFirst = index === 0;

            return (
              <div
                key={index}
                className={`group border border-gray-200 rounded-xl sm:h-[350px] p-8 flex flex-col items-start gap-5 justify-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2
        ${isFirst ? "bg-[#dd402b] text-white" : "bg-white hover:bg-[#dd402b]"}`}
              >
                {/* Icon */}
                <div
                  className={`flex items-center justify-center text-5xl transition
          ${isFirst ? "text-white" : "text-[#dd402b] group-hover:text-white"}`}
                >
                  <Icon />
                </div>

                {/* Title */}
                <h4
                  className={`text-xl font-serif font-extrabold transition
          ${isFirst ? "text-white" : "group-hover:text-white"}`}
                >
                  {item.title}
                </h4>

                {/* Description */}
                <p
                  className={`text-sm leading-relaxed transition
          ${isFirst ? "text-white" : "text-gray-500 group-hover:text-white"}`}
                >
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Blur / Fade */}
        <div className="pointer-events-none absolute -bottom-3 left-0 w-full h-10 backdrop-blur-sm bg-white/50 z-10"></div>
      </section>

      {/* IMG */}
      <section
        className="relative lg:h-[600px] px-7 py-10 sm:px-20 sm:py-20 lg:px-0 lg:py-0 h-auto bg-center bg-cover bg-fixed flex items-center justify-center"
        style={{
          backgroundImage: `url(${bgCar})`,
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <img
          src={car2}
          alt="center"
          className="relative z-10 lg:w-[75%] w-auto mt-8"
        />
      </section>
    </>
  );
}

export default OurProcess;
