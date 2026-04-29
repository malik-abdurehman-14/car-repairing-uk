"use client";

import React from "react";
import { CgArrowLongRight } from "react-icons/cg";
import Image from "next/image";
import Button from "@/components/Button"; // adjust path if needed
import worker from "/worker.png"; // move image to /public/assets/

function Community() {
  return (
    <section className="relative bg-[#f3f3f3] xl:px-20 sm:px-8 px-5 md:py-24 py-14 flex gap-3 items-center justify-end">
      <Image
        className="hidden lg:flex absolute -left-10 bottom-0"
        src={worker}
        alt="worker"
      />

      <div className="lg:w-[70%] w-full flex md:flex-row flex-col gap-8 items-center lg:justify-end justify-between">
        <div className="flex flex-col md:items-start items-center gap-3">
          <div className="flex items-center gap-2">
            <p className="heading-autofiix text-red-600 text-sm">
              JOIN OUR COMMUNITY
            </p>
          </div>

          <h3 className="testimonial md:w-[500px] text-[25px] md:text-start text-center leading-snug">
            Trusted repairs backed by a 24-month service warranty
          </h3>

          <p className="heading-autofixx md:w-[70%] text-base md:text-start text-center text-gray-500">
            Become part of the Alliance Bodyshop community and enjoy reliable
            service, expert workmanship, and long-term peace of mind with every
            repair.
          </p>
        </div>

        <div>
          <Button
            text="APPLY MEMBERSHIP"
            icon={CgArrowLongRight}
            bg="bg-black"
            hoverBg="bg-red-600"
            textColor="text-white"
            hoverTextColor="text-white"
            padding="py-6 px-6"
            textSize="text-xs"
            rounded="rounded-none"
            link="/contact"
          />
        </div>
      </div>
    </section>
  );
}

export default Community;
