"use client";

import React, { useState, useEffect } from "react";
// import bg1 from "/hero1.jpg";
// import bg2 from "/hero2.jpg";
// import bg3 from "/hero3.jpg";
import Link from "next/link";
import { CgArrowLongRight } from "react-icons/cg";
import Button from "../components/Button";
// import worker from "/worker.png";
import { FaCarAlt } from "react-icons/fa";
import { GiFlatTire, GiTap, GiAutoRepair } from "react-icons/gi";
import { FaScrewdriverWrench } from "react-icons/fa6";

function Hero() {
  const slides = [
    {
      bg: "/hero1.jpg",
      smallText: "AUTOMOTIVE SERVICES",
      heading1: "WE FIX",
      heading2: "EVERYTHING",
      btnText: "Learn More",
    },
    {
      bg: "/hero2.jpg",
      smallText: "QUALITY MAINTENANCE",
      heading1: "KEEP YOUR",
      heading2: "CAR SAFE",
      btnText: "Learn More",
    },
    {
      bg: "/hero3.jpg",
      smallText: "TRUSTED PROFESSIONALS",
      heading1: "EXPERT",
      heading2: "MECHANICS",
      btnText: "Learn More",
    },
  ];

  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  // Auto-slide effect
  useEffect(() => {
    const timer = setTimeout(() => {
      handleNext();
    }, 5000);
    return () => clearTimeout(timer);
  }, [current]);

  const handleNext = () => {
    setTransitioning(true);
    setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
      setTransitioning(false);
    }, 1000); // duration matches text transition
  };

  const handleDotClick = (index) => {
    if (index === current) return;
    setTransitioning(true);
    setTimeout(() => {
      setCurrent(index);
      setTransitioning(false);
    }, 500);
  };

  const services = [
    {
      icon: <FaCarAlt size={24} />,
      name: "Scratch & Dent Repair",
      link: "/scratch-dent-repair",
    },
    {
      icon: <FaScrewdriverWrench size={24} />,
      name: "Accident Repair",
      link: "/accident-repair",
    },
    {
      icon: <FaCarAlt size={24} />,
      name: "Car Body Repairs",
      link: "/car-body-repairs",
    },
    {
      icon: <GiAutoRepair size={24} />,
      name: "Mechanical Repairs",
      link: "/mechanical-repairs",
    },
    {
      icon: <GiTap size={24} />,
      name: "Performance Upgrades",
      link: "/performance-upgrades",
    },
  ];

  const slide = slides[current];

  return (
    <>
      <section className="relative lg:h-[80vh] h-auto overflow-hidden">
        {/* Background Image */}
        <div
          key={current}
          className="absolute inset-0 bg-cover bg-center transition-all duration-[2000ms]"
          style={{ backgroundImage: `url(${slide.bg})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/20 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="flex lg:flex-row flex-col gap-12 lg:justify-between h-full xl:px-20 sm:px-8 px-4 py-20 z-10">
          <div className="lg:w-[50%] w-full flex flex-col gap-2">
            <p
              className={`red heading-autofiix sm:text-sm text-xs transform transition-all duration-1000 ${
                transitioning
                  ? "translate-x-10 opacity-0"
                  : "translate-x-0 opacity-100"
              }`}
            >
              {slide.smallText}
            </p>
            <h1
              className={`heading-autofiix lg:text-[80px] sm:text-[60px] text-[50px] text-white transform transition-all duration-1000 ${
                transitioning
                  ? "translate-x-10 opacity-0"
                  : "translate-x-0 opacity-100"
              }`}
            >
              {slide.heading1}
            </h1>
            <h2
              className={`heading-autofiix lg:text-[100px] md:text-[80px] sm:text-[60px] text-[50px] md:-mt-12 -mt-8 text-stroke-white transform transition-all duration-1000 ${
                transitioning
                  ? "translate-x-10 opacity-0"
                  : "translate-x-0 opacity-100"
              }`}
            >
              {slide.heading2}
            </h2>
            <div
              className={`sm:flex hidden transform transition-all duration-1000 ${
                transitioning
                  ? "translate-x-10 opacity-0"
                  : "translate-x-0 opacity-100"
              }`}
            >
              <Button
                text={slide.btnText}
                icon={CgArrowLongRight}
                bg="bg-white"
                hoverBg="bg-red-600"
                textColor="text-black"
                hoverTextColor="group-hover:text-white"
                padding="sm:py-6 py-4 px-6"
                textSize="text-xs"
                rounded="rounded-none"
                link="/about-us"
              />
            </div>
            {/* Dots Navigation */}
            <div className="sm:mt-12 mt-10 sm:ml-0 ml-3 sm:flex hidden gap-3 z-10">
              {slides.map((_, index) => (
                <span
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`w-2 h-2 cursor-pointer transition-all duration-300 ${
                    current === index ? "bg-red-600 scale-125" : "bg-white"
                  }`}
                ></span>
              ))}
            </div>
          </div>
          {/* right-side */}
          <div className="lg:w-[40%] w-full flex sm:flex-row flex-col items-start z-10">
            <div className="flex sm:flex-col flex-row gap-1">
              {/* box */}
              <div className="bg-white sm:rounded-l-md sm:rounded-tr-none rounded-t-md sm:py-3 py-2 sm:px-5 px-6 flex sm:flex-col flex-row sm:gap-0 gap-2 items-center justify-center group cursor-pointer">
                <p className="text-red-500">
                  <FaCarAlt size={24} />
                </p>
                <p className="text-black">Services</p>
              </div>
              {/* box */}
              <div className="bg-white sm:rounded-l-md sm:rounded-tr-none rounded-t-md sm:py-3 py-2 sm:px-5 px-6 flex sm:flex-col flex-row sm:gap-0 gap-2 items-center justify-center group cursor-pointer">
                <p className="text-black group-hover:text-red-500">
                  <GiFlatTire size={24} />
                </p>
                <p className="text-black">Tires</p>
              </div>
            </div>
            <div className="bg-white px-6 py-4 rounded-r-md sm:w-[500px] w-full">
              <p className="text-gray-900 text-lg font-bold mb-4">
                Find the right tire or service for you
              </p>
              <div className="border border-gray-400 rounded-md">
                {services.map((item, index) => (
                  <Link
                    key={index}
                    href={`/service/${item.link}`}
                    className="flex items-center gap-5 justify-between py-4 px-4 cursor-pointer border-b border-gray-400 hover:bg-red-500 group"
                  >
                    <div className="flex items-center gap-2 group-hover:text-white text-black">
                      {item.icon}
                      {item.name}
                    </div>
                    <p className="text-black group-hover:text-white">
                      <CgArrowLongRight size={20} />
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="xl:px-20 sm:px-8 px-4 bg-white w-full z-30">
        <div className="w-full -mt-4 z-20 flex justify-center">
          <div className="lg:w-[75%] w-[100%] flex items-center bg-white border-t-8 border-red-600 shadow-2xl xl:px-20 sm:px-8 px-6 sm:py-12 py-8 relative">
            <div className="flex flex-col gap-3">
              <p className="heading-autofiix text-black text-2xl">
                Car repair workshop
              </p>
              <p className="text-gray-500 text-base font-normal ">
                Problem with your car? Don’t worry, we can help you.
              </p>
              <p className="text-gray-500 text-base font-normal -mt-3">
                Feel free to contact with our team!
              </p>
              <p className="sm:text-2xl text-sm font-semibold mb-1 red heading-autofiix">
                +44 208 501 5010
              </p>
              <div>
                <Button
                  text="CONTACT US"
                  icon={CgArrowLongRight}
                  bg="bg-[#1e1e1e]"
                  hoverBg="bg-red-600"
                  textColor="text-white"
                  hoverTextColor="text-white"
                  padding="sm:py-6 py-4 px-6"
                  textSize="text-xs"
                  rounded="rounded-none"
                  link="/contact"
                />
              </div>
            </div>
            <img
              className="hidden md:flex absolute md:right-3 right-0 bottom-0"
              src="/worker.png"
              alt=""
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
