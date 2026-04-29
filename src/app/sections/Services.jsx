"use client";

import React from "react";
import Button from "@/components/Button";
import { CgArrowLongRight } from "react-icons/cg";
import { FaCar } from "react-icons/fa";
import ServiceCard from "@/components/ServiceCard";
import { FaScrewdriverWrench } from "react-icons/fa6";
import Heading from "@/components/Heading";
import img1 from "/service-1.jpg";
import img2 from "/service-2.jpg";
import img3 from "/service-3.jpg";

function Services() {
  const services = [
    {
      image: img1,
      icon: <FaScrewdriverWrench size={32} />,
      title: "Scratch & Dent Repair",
      description:
        "We repair minor scratches and dents to restore your car’s original look. Precision tools and expert finishing ensure smooth, flawless results.",
      link: "/scratch-dent-repair",
    },
    {
      image: img2,
      icon: <FaCar size={32} />,
      title: "Accident Repair",
      description:
        "Complete accident repair services to bring your vehicle back to safe condition. From bodywork to paint matching, we restore strength and appearance.",
      link: "/accident-repair",
    },
    {
      image: img3,
      icon: <FaScrewdriverWrench size={32} />,
      title: "Car Body Repairs",
      description:
        "Professional repair solutions for damaged panels, bumpers, and body parts. Built for durability with high-quality materials and skilled workmanship.",
      link: "/car-body-repairs",
    },
  ];
  return (
    <>
      <section className="bg-gray-100 xl:px-20 sm:px-8 px-5 lg:py-24 py-16 flex flex-col md:gap-14 gap-10">
        {/* CONTENT */}
        <div className="flex flex-col gap-6">
          <Heading title="WHAT WE OFFER" />
          <div className="flex sm:flex-row flex-col sm:items-center items-start sm:justify-between gap-4">
            <h3 className="sm:w-[60%] heading text-[60px] leading-snug">
              Our Services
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

        {/* CARDS */}
        <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 md:gap-8 gap-5">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              index={index}
              service={service}
              icon={service.icon}
              title={service.title}
              description={service.description}
              image={service.image}
              link={service.link}
            />
          ))}
        </div>

        {/* dots */}
        <div className="w-full flex gap-2 justify-center md:mt-5">
          <div className="border-2 border-red-600 cursor-pointer">
            <div className="h-2 w-2 m-1 bg-red-600"></div>
          </div>
          <div className="hover:border-2 hover:border-red-600 cursor-pointer">
            <div className="h-2 w-2 m-1 bg-gray-600 hover:bg-red-600"></div>
          </div>
          <div className="hover:border-2 hover:border-red-600 cursor-pointer">
            <div className="h-2 w-2 m-1 bg-gray-600 hover:bg-red-600"></div>
          </div>
          <div className="hover:border-2 hover:border-red-600 cursor-pointer">
            <div className="h-2 w-2 m-1 bg-gray-600 hover:bg-red-600"></div>
          </div>
          <div className="hover:border-2 hover:border-red-600 cursor-pointer">
            <div className="h-2 w-2 m-1 bg-gray-600 hover:bg-red-600"></div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Services;
