"use client";

import React, { useState } from "react";
import bg from "/contact-bg.jpg";
import Input from "@/components/Input";
import Button from "@/components/Button";
import { CgArrowLongRight } from "react-icons/cg";
import { FiPhone } from "react-icons/fi";
import Heading from "@/components/Heading";

function Appointment() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    reason: "",
    vehicle: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    for (let key in formData) {
      if (!formData[key]) {
        alert("Please fill all fields before submitting.");
        return;
      }
    }

    const message = `
🚗 *New Service Appointment*

👤 Name: ${formData.name}
📞 Phone: ${formData.phone}
📧 Email: ${formData.email}

🛠 Reason: ${formData.reason}
🚘 Vehicle: ${formData.vehicle}

📅 Date: ${formData.date}
⏰ Time: ${formData.time}
    `;

    const whatsappNumber = "447508866707";
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message,
    )}`;

    window.open(whatsappURL, "_blank");

    setFormData({
      name: "",
      phone: "",
      email: "",
      reason: "",
      vehicle: "",
      date: "",
      time: "",
    });
  };

  return (
    <section className="flex md:flex-row flex-col min-h-screen">
      {/* LEFT */}
      <div
        className="bg-cover md:min-h-screen bg-center md:w-1/2 w-full md:py-32 py-14 px-3 flex flex-col md:items-end items-center justify-between gap-4"
        style={{ backgroundImage: `url(${bg})` }}
      >
        <div className="flex flex-col h-full md:items-start items-center justify-between gap-4">
          <div className="flex flex-col md:items-start items-center gap-1">
            <div className="flex items-center">
              <p className="text-white font-serif font-extrabold text-6xl">£</p>
              <span className="text-white font-serif font-extrabold text-[120px]">
                10
              </span>
              <div className="bg-red-600 px-3 py-1 text-white text-2xl font-serif -ml-11 mt-5">
                OFF
              </div>
            </div>

            <p className="font-serif font-extrabold text-white text-4xl w-[350px] md:text-left text-center">
              Back on a set of 4 select tires
            </p>

            <div className="mt-6">
              <Button
                text="GET DETAILS"
                icon={CgArrowLongRight}
                bg="bg-white"
                hoverBg="bg-red-600"
                textColor="text-black"
                hoverTextColor="group-hover:text-white"
                padding="py-5 px-8"
                textSize="text-xs"
                rounded="rounded-none"
                link="/contact"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <FiPhone className="text-4xl text-white" />
            <div>
              <h3 className="text-gray-300 text-sm">Contact Us</h3>
              <p className="text-2xl font-extrabold text-white">
                +44 208 501 5010
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="md:w-1/2 w-full bg-[#f7f7f7] flex flex-col lg:px-12 px-7 lg:py-20 py-14 gap-6">
        <Heading title="SCHEDULE A SERVICE" />
        <h3 className="heading text-[60px] leading-snug">
          Schedule an online appointment
        </h3>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            placeholder="Your name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />

          <div className="flex sm:flex-row flex-col gap-4">
            <Input
              placeholder="Phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
            <Input
              placeholder="Email address"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <Input
            placeholder="Appointment Reason"
            name="reason"
            value={formData.reason}
            onChange={handleChange}
          />

          <Input
            placeholder="Vehicle Information"
            name="vehicle"
            value={formData.vehicle}
            onChange={handleChange}
          />

          {/* DATE & TIME PICKERS */}
          <div className="flex sm:flex-row flex-col gap-4">
            <Input
              type="date"
              name="date"
              min={new Date().toISOString().split("T")[0]}
              value={formData.date}
              onChange={handleChange}
            />

            <Input
              type="time"
              name="time"
              min="09:00"
              max="18:00"
              value={formData.time}
              onChange={handleChange}
            />
          </div>

          <div className="flex justify-center mt-4">
            <Button
              text="CONFIRM APPOINTMENT"
              icon={CgArrowLongRight}
              bg="bg-red-600"
              hoverBg="bg-white"
              textColor="text-white"
              hoverTextColor="group-hover:text-black"
              padding="py-4 px-6"
              textSize="text-xs"
              rounded="rounded-none"
              type="submit"
            />
          </div>
        </form>
      </div>
    </section>
  );
}

export default Appointment;
