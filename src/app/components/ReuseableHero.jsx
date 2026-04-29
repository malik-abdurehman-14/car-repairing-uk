"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { IoIosArrowForward } from "react-icons/io";

import bg from "/about-hero.jpg"; // move image to public/assets

function ReuseableHero({ pageTitle }) {
  const pathname = usePathname();

  const isServiceDetail = pathname.startsWith("/service/");

  // extract serviceId manually from URL
  const serviceId = isServiceDetail ? pathname.split("/service/")[1] : null;

  return (
    <div className="w-full sm:h-[30vh] h-[40vh] relative flex items-center">
      <Image
        src={bg}
        alt="hero"
        className="h-full object-cover"
        fill
        priority
      />

      <h1 className="absolute sm:top-1/2 sm:-translate-y-1/2 xl:left-20 sm:left-8 left-5 text-white font-serif sm:text-[55px] text-[40px] font-extrabold capitalize">
        {pageTitle}
      </h1>

      <div
        className="absolute -bottom-1 left-0 bg-white xl:pl-20 sm:pl-8 pl-5 pr-14 py-4 flex items-center gap-2"
        style={{
          clipPath: "polygon(0 0, 90% 0, 100% 100%, 0% 100%)",
        }}
      >
        <Link
          href="/"
          className="text-base text-gray-800 hover:text-red-600 hover:underline font-bold"
        >
          Home
        </Link>

        <span className="text-base text-red-600">
          <IoIosArrowForward size={20} />
        </span>

        {isServiceDetail ? (
          <>
            <Link
              href="/all-services"
              className="text-base text-gray-800 hover:text-red-600 hover:underline font-bold"
            >
              Service
            </Link>

            <span className="text-base text-red-600">
              <IoIosArrowForward size={20} />
            </span>

            <span className="text-base text-gray-600 font-light capitalize">
              {serviceId?.replace(/-/g, " ")}
            </span>
          </>
        ) : (
          <span className="text-base text-gray-600 font-light">
            {pageTitle}
          </span>
        )}
      </div>
    </div>
  );
}

export default ReuseableHero;
