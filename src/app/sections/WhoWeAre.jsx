"use client";

import React from "react";
import Button from "@/components/Button";
import { CgArrowLongRight } from "react-icons/cg";
import Heading from "@/components/Heading";
import img1 from "/who-we-are.jpg";
import card2 from "/why-us-2.png";
import card1 from "/why-us-1.png";
import card4 from "/why-us-4.png";
import card3 from "/why-us-3.png";

function WhoWeAre() {
  const data = [
    {
      img: card1,
      title: "Economical Pricing",
      defaultServerConditions:
        "Economical car servicing and repairs. Get savings up to 45% on car servicing and repairs.",
    },
    {
      img: card2,
      title: "Genuine Spare Parts",
      desc: "Spare parts that are used are 100% genuine manufacture approved OEM/OES spare parts.",
    },
    {
      img: card3,
      title: "Full Warranty",
      defaultServerConditions:
        "Get assured warranty on all the car service or repairs and spare parts.",
    },
    {
      img: card4,
      title: "Professional Service",
      desc: "Our dedicated, professional, and well-trained team provides the best and genuine advice on car issues.",
    },
  ];

  return (
    <>
      <section className="">
        <div className="bg-white flex md:flex-row flex-col items-start justify-between sm:gap-10 gap-6 md:py-24 py-14 xl:px-20 sm:px-8 px-5">
          <div className="md:w-[50%] flex flex-col gap-4">
            <Heading title="WHO WE ARE" />
            <h3 className="lg:w-[70%] w-full heading text-[60px] leading-snug">
              Get auto repairs you can trust
            </h3>
          </div>
          <div className="md:w-[50%] flex flex-col gap-4">
            <p className="heading-autofixx sm:text-xl text-lg text-gray-900">
              At Alliance Bodyshop, we specialize in professional car repair and
              maintenance services tailored to modern vehicles.
            </p>
            <p className="heading-autofixx sm:text-base text-sm text-gray-700 leading-loose">
              Our team of skilled technicians combines hands-on experience with
              advanced diagnostic tools to deliver reliable and long-lasting
              results. From accident repairs to mechanical servicing, we focus
              on precision, transparency, and customer satisfaction.{" "}
              <span className="text-gray-800 underline">
                Every vehicle we service
              </span>{" "}
              is treated with care, ensuring safety, performance, and a flawless
              finish that meets industry standards.
            </p>
          </div>
        </div>
        <div className="md:bg-[#f3f3f3] bg-white lg:pb-6">
          <div className="md:bg-[#f3f3f3] bg-white flex sm:flex-row flex-col items-start justify-between gap-10 xl:px-20 sm:px-8 px-5">
            <div className="sm:w-[50%] md:-mt-28">
              <img
                className="md:h-auto h-full object-cover"
                src={img1}
                alt=""
              />
            </div>
            <div className="sm:w-[50%] w-full border-t-8 border-red-600 py-10 flex gap-10 items-center justify-center">
              <div className="flex flex-col gap-2 items-center">
                <p className="font-extrabold font-serif red sm:text-[60px] text-[50px]">
                  10+
                </p>
                <p className="text-gray-800 text-center heading-autofiix text-xs">
                  YEARS IN BUSINESS
                </p>
              </div>
              <div className="border border-gray-800 h-20"></div>
              <div className="flex flex-col gap-2 items-center">
                <p className="font-extrabold font-serif red sm:text-[60px] text-[50px]">
                  10+
                </p>
                <p className="text-gray-800 text-center heading-autofiix text-xs">
                  WORKSHOPS
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* whu-us-section */}
      <section className="xl:px-20 sm:px-8 px-5 sm:py-24 py-14 bg-[#f3f3f3] flex flex-col gap-10 w-full">
        <div className="flex flex-col gap-6">
          <Heading title="WHY US" />
          <div className="flex sm:flex-row flex-col sm:items-center justify-between gap-2">
            <h3 className="md:w-[40%] heading text-[60px] leading-snug">
              Benefits of Autofiix services
            </h3>
            <div>
              <Button
                text="SEE ALL SERVICES"
                icon={CgArrowLongRight}
                bg="bg-white"
                hoverBg="bg-red-600"
                textColor="text-black"
                hoverTextColor="group-hover:text-white"
                padding="py-4 px-6"
                textSize="text-xs"
                rounded="rounded-none"
                link="/all-services"
              />
            </div>
          </div>
        </div>
        {/* cards */}
        <div className="grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 sm:gap-6 gap-4 w-full">
          {data.map((item, index) => (
            <div
              key={index}
              className="bg-white flex flex-col items-start gap-6 p-8"
            >
              <img src={item.img} alt="" />
              <h3 className="font-serif font-bold text-xl text-gray-900">
                {item.title}
              </h3>
              <p className="heading-autofixx text-base text-gray-700">
                {item.desc ? item.desc : item.defaultServerConditions}
              </p>
            </div>
          ))}
        </div>
        {/* note */}
        <div className="flex items-center justify-center w-full text-xl font-serif font-bold text-gray-900 sm:mt-7">
          Have Questions? We’re here to help!{" "}
          <span className="red font-sans"> +44 208 501 5010</span>
        </div>
      </section>
    </>
  );
}

export default WhoWeAre;
