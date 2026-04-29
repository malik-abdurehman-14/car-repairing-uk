"use client";

import React from "react";

function Input({
  type = "text",
  placeholder = "",
  width = "w-full",
  padding = "px-4 py-3",
  rounded = "rounded-md",
  name,
  value,
  onChange,
  min,
  max,
}) {
  return (
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      min={min}
      max={max}
      className={`
        ${width}
        ${padding}
        ${rounded}
        border border-gray-200
        text-gray-800
        placeholder-gray-400
        bg-white
        focus:outline-none
        focus:ring-1
        focus:ring-red-600
        focus:border-red-600
        transition
        duration-200
      `}
    />
  );
}

export default Input;
