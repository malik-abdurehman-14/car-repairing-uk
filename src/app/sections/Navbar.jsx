"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

// import logo from "/new-logo.png";
// import logo2 from "/new-logo-dark.png";

import Button from "../components/Button";

import { FiPhone, FiClock } from "react-icons/fi";
import { FaStar } from "react-icons/fa6";
import { HiOutlineMenuAlt1 } from "react-icons/hi";
import { RxCross2 } from "react-icons/rx";
import { MdArrowForwardIos } from "react-icons/md";
import { IoCall } from "react-icons/io5";
import { Drawer } from "@mui/material";

function Navbar() {
  const pathname = usePathname();

  const [drawerOpen, setDrawerOpen] = useState(false);

  const menuItems = [
    { name: "HOME", link: "/" },
    { name: "ABOUT US", link: "/about-us" },
    { name: "SERVICES", link: "/all-services" },
    { name: "GALLERY", link: "/gallery" },
    { name: "CONTACT", link: "/contact" },
  ];

  const services = [
    { name: "All Services", link: "/all-services" },
    { name: "Scratch & Dent Repair", link: "/service/scratch-dent-repair" },
    { name: "Accident Repair", link: "/service/accident-repair" },
    { name: "Car Body Repairs", link: "/service/car-body-repairs" },
    { name: "Mechanical Repairs", link: "/service/mechanical-repairs" },
    { name: "Performance Upgrades", link: "/service/performance-upgrades" },
    { name: "Service & Maintenance", link: "/service/service-maintenance" },
  ];

  const drawerRef = useRef(null);

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  const handleClickOutside = (event) => {
    if (drawerRef.current && !drawerRef.current.contains(event.target)) {
      setDrawerOpen(false);
    }
  };

  useEffect(() => {
    if (drawerOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [drawerOpen]);

  const isActive = (link) => pathname === link;
  const isServiceActive =
    pathname.startsWith("/service") || pathname === "/all-services";

  return (
    <section>
      {/* Top Bar */}
      <div className="sm:py-8 py-4 xl:px-20 sm:px-8 px-4 bg-[#1e1e1e] flex items-center justify-between md:gap-10">
        <Link href="/">
          <Image
            src="/new-logo.png"
            alt="logo"
            width={170}
            height={70}
            className="w-0 md:w-[170px] h-[70px] object-cover"
          />
        </Link>

        <div className="flex items-center justify-between lg:gap-8 gap-4 text-[#0f3354] md:w-auto w-full">
          <div className="flex items-center lg:gap-3 gap-2">
            <div className="lg:text-4xl text-3xl sm:flex hidden red">
              <FiPhone />
            </div>
            <div>
              <h3 className="sm:text-sm text-xs text-gray-300">Call Us</h3>
              <a
                href="tel:+02085015010"
                className="sm:text-lg text-base font-extrabold red"
              >
                +44 208 501 5010
              </a>
            </div>
          </div>

          <div className="flex items-center lg:gap-3 gap-2">
            <div className="lg:text-4xl text-3xl sm:flex hidden red">
              <FiClock />
            </div>
            <div>
              <h3 className="sm:text-sm text-xs text-gray-300">Mon - Fri</h3>
              <p className="sm:text-lg text-base font-extrabold red">
                09:00AM - 06:00PM
              </p>
            </div>
          </div>

          <div className="hidden lg:flex flex-col gap-1">
            <h3 className="text-gray-100 text-sm">Alliance Bodyshop</h3>
            <div className="flex items-center gap-1 text-yellow-500">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <span className="underline text-gray-300 text-xs">
                1157 Reviews
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <div className="bg-white w-full xl:px-20 sm:px-8 px-4 flex items-center justify-between gap-8">
        {/* Mobile Menu Button */}
        <div onClick={toggleDrawer(true)} className="flex lg:hidden text-3xl">
          <HiOutlineMenuAlt1 />
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex border-r border-gray-300">
          {menuItems.map((item, index) => {
            if (item.name === "SERVICES") {
              return (
                <div
                  key={index}
                  className="relative group border-l border-gray-300"
                >
                  <Link
                    href="/all-services"
                    className={`py-5 px-6 text-sm font-bold ${
                      isServiceActive
                        ? "text-red-600"
                        : "text-gray-900 hover:text-red-600"
                    }`}
                  >
                    SERVICES
                  </Link>

                  {/* Dropdown */}
                  <div className="absolute left-0 top-full w-72 bg-white shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                    {services.map((service, i) => (
                      <Link
                        key={i}
                        href={service.link}
                        className={`block px-5 py-4 border-b ${
                          pathname === service.link
                            ? "text-red-600 font-semibold"
                            : "text-gray-700"
                        }`}
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={index}
                href={item.link}
                className={`py-5 px-6 text-sm font-bold border-l ${
                  isActive(item.link)
                    ? "text-red-600"
                    : "text-gray-900 hover:text-red-600"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Mobile Logo */}
        <Link href="/" className="md:hidden">
          <Image
            src="/new-logo-dark.png"
            alt="logo"
            width={180}
            height={100}
            className="w-[180px] h-[100px]"
          />
        </Link>

        {/* Desktop Button */}
        <div className="hidden md:flex">
          <Button link="/contact" text="Book An Appointment" />
        </div>

        {/* Mobile Call Button */}
        <Link
          href="/contact"
          className="md:hidden bg-red-600 p-2 rounded-md text-white"
        >
          <IoCall />
        </Link>
      </div>

      {/* Drawer */}
      <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
        <div ref={drawerRef} className="p-6">
          <Image src="/new-logo-dark.png" alt="logo" className="w-[150px]" />

          <div className="mt-6 flex flex-col gap-4">
            {menuItems.map((item, index) => (
              <Link key={index} href={item.link}>
                {item.name}
              </Link>
            ))}
          </div>

          <RxCross2
            className="absolute top-4 right-4 cursor-pointer"
            onClick={toggleDrawer(false)}
          />
        </div>
      </Drawer>
    </section>
  );
}

export default Navbar;
