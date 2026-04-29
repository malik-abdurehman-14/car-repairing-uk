"use client";

import React from "react";
import Link from "next/link";
import { CgArrowLongRight } from "react-icons/cg";

function ServiceCard({ icon, title, description, image, link, key }) {
  return (
    <>
      <div
        key={key}
        className="relative hover:shadow-xl flex flex-col w-auto hover:border-t-4 hover:border-red-600"
      >
        <div className="absolute top-0 left-10 bg-red-600 p-4 text-white">
          {icon}
        </div>
        <img src={image} alt="" />
        <div className="flex flex-col bg-white sm:h-[260px] h-auto justify-between sm:px-7 px-3 py-7 pb-10">
          <div>
            <Link
              href={`/service/${link}`}
              className="font-serif font-bold text-2xl text-gray-900 hover:text-red-600"
            >
              {title}
            </Link>
            <p className="heading-autofixx text-base text-gray-500 mt-3">
              {description}
            </p>
          </div>
          <Link
            href={`/service/${link}`}
            className="heading-autofiix red hover:text-gray-800 flex items-center gap-2 text-sm sm:mt-0 mt-5"
          >
            Check MORE <CgArrowLongRight />
          </Link>
        </div>
      </div>
    </>
  );
}

export default ServiceCard;
