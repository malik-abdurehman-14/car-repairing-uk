"use client";

import React from "react";
import img from "/heading-icon.png";

function Heading({ title }) {
  return (
    <>
      <div className="flex items-center gap-2">
        <img className="w-6" src={img} alt="" />
        <p className="heading-autofiix text-red-600 text-sm">{title}</p>
      </div>
    </>
  );
}

export default Heading;
