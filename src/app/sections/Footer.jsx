"use client";

import React from "react";
import { MapPin, Mail, Phone, ArrowUp } from "lucide-react";

import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

import Link from "next/link";
import Button from "../components/Button";
import Input from "../components/Input";
import { CgArrowLongRight } from "react-icons/cg";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#1f1f1f] text-gray-400 pt-16 pb-8">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* TOP SECTION */}
        <div className="flex flex-col md:flex-row justify-between gap-10 lg:gap-20 mb-14">
          {/* LEFT */}
          <div className="md:w-[30%]">
            <div className="flex items-center gap-3 mb-6">
              <img
                className="w-[150px] h-[90px]"
                src="/images/new-logo.png"
                alt="logo"
              />
            </div>

            <p className="text-sm leading-relaxed mb-8 max-w-md">
              Alliance Group Bodyshop is built for Auto Repair and Car
              Maintenance shops but is suitable for all companies with related
              services.
            </p>

            <div className="space-y-2 text-sm">
              {[
                ["Monday", "9:00 AM — 6:00 PM"],
                ["Tuesday", "9:00 AM — 6:00 PM"],
                ["Wednesday", "9:00 AM — 6:00 PM"],
                ["Thursday", "9:00 AM — 6:00 PM"],
                ["Friday", "9:00 AM — 6:00 PM"],
                ["Saturday", "10:30 AM — 5:00 PM"],
              ].map(([day, time]) => (
                <div key={day} className="flex justify-between">
                  <span className="text-gray-500">{day}</span>
                  <span>{time}</span>
                </div>
              ))}

              <div className="flex justify-between">
                <span className="text-gray-500">Sunday</span>
                <span className="text-red-600">We're Closed</span>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="md:w-[70%]">
            {/* Newsletter */}
            <div className="flex flex-col xl:flex-row gap-6 xl:items-center xl:justify-between mb-10">
              <div>
                <h3 className="heading-autofiix text-white text-xl sm:text-2xl">
                  Get latest updates
                </h3>
                <h3 className="heading-autofiix text-white text-xl sm:text-2xl">
                  and offers
                </h3>
              </div>

              <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-3">
                <Input
                  placeholder="Your email address..."
                  width="w-full sm:w-[320px]"
                  padding="px-5 py-3"
                  rounded="rounded-none"
                />

                <Button
                  text="SUBSCRIBE"
                  icon={CgArrowLongRight}
                  bg="bg-red-600"
                  hoverBg="bg-white"
                  textColor="text-white"
                  hoverTextColor="text-black"
                  padding="py-4 px-6"
                  textSize="text-xs"
                  rounded="rounded-none"
                />
              </div>
            </div>

            <div className="h-1 bg-red-600 mb-12"></div>

            {/* LINKS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {[
                {
                  title: "Our Services",
                  links: [
                    {
                      title: "Scratch & Dent Repair",
                      link: "/service/scratch-dent-repair",
                    },
                    {
                      title: "Accident Repair",
                      link: "/service/accident-repair",
                    },
                    {
                      title: "Car Body Repair",
                      link: "/service/car-body-repairs",
                    },
                    {
                      title: "Mechanical Repair",
                      link: "/service/mechanical-repairs",
                    },
                    {
                      title: "Performance Upgrades",
                      link: "/service/performance-upgrades",
                    },
                    {
                      title: "Service Maintenance",
                      link: "/service/service-maintenance",
                    },
                  ],
                },
                {
                  title: "About Us",
                  links: [
                    { title: "Home", link: "/" },
                    { title: "About Us", link: "/about-us" },
                    { title: "All Services", link: "/all-services" },
                    { title: "Our Gallery", link: "/gallery" },
                    { title: "Contact", link: "/contact" },
                  ],
                },
                {
                  title: "Quick Links",
                  links: [
                    { title: "Partners", link: "/" },
                    { title: "Careers", link: "/" },
                    { title: "Customer Feedback", link: "/" },
                    { title: "Privacy Policy", link: "/" },
                  ],
                },
              ].map((section) => (
                <div key={section.title}>
                  <h4 className="text-white text-base sm:text-lg font-semibold mb-5">
                    {section.title}
                  </h4>

                  <ul className="space-y-3">
                    {section.links.map((item) => (
                      <li key={item.title}>
                        <Link
                          href={item.link}
                          className="hover:text-red-600 transition-colors"
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CONTACT INFO */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            {
              icon: <MapPin />,
              title: "Bracken industrial estate",
              desc: "Forest road, Hainault",
            },
            {
              icon: <Mail />,
              title: "Email us:",
              desc: "info@alliancegroupbodyshop.com",
            },
            {
              icon: <Phone />,
              title: "Call for support:",
              desc: "+0208 501 5010",
            },
          ].map((item, i) => (
            <div key={i} className="bg-[#2a2a2a] p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white">
                {item.icon}
              </div>
              <div>
                <p className="text-white font-medium">{item.title}</p>
                <p className="text-sm">{item.desc}</p>
              </div>
            </div>
          ))}

          {/* SOCIAL */}
          <div className="bg-[#2a2a2a] p-5">
            <p className="text-white font-medium mb-3">Follow us:</p>

            <div className="flex gap-4">
              {[FaFacebookF, FaTwitter, FaInstagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="hover:text-red-600 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-gray-800 text-sm">
          <p>
            Copyright © 2025{" "}
            <span className="underline hover:text-red-600 cursor-pointer">
              Alliance Group Bodyshop
            </span>
            . All rights reserved
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:text-red-600 transition-colors"
          >
            Back To Top
            <div className="w-8 h-8 rounded-full border-2 flex items-center justify-center">
              <ArrowUp className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
