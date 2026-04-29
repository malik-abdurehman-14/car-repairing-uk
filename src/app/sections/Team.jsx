"use client";

import React from "react";
import { useState } from "react";
import Button from "@/components/Button";
import { CgArrowLongRight, CgArrowLongLeft } from "react-icons/cg";

function Team() {
  const CARD_WIDTH = 250;
  const GAP = 32;

  const team = [
    {
      name: "Alice Johnson",
      role: "Lead Mechanic",
      img: "/src/assets/team-1.jpg",
    },
    {
      name: "Bob Williams",
      role: "Service Advisor",
      img: "/src/assets/team-2.jpg",
    },
    {
      name: "Catherine Brown",
      role: "Technician",
      img: "/src/assets/team-3.jpg",
    },
    {
      name: "David Wilson",
      role: "Customer Support",
      img: "/src/assets/team-4.jpg",
    },
    {
      name: "Eva Davis",
      role: "Parts Specialist",
      img: "/src/assets/team-5.jpg",
    },
    {
      name: "Frank Miller",
      role: "Quality Inspector",
      img: "/src/assets/team-6.jpg",
    },
    {
      name: "Grace Lee",
      role: "Workshop Manager",
      img: "/src/assets/team-7.jpg",
    },
    {
      name: "Henry Taylor",
      role: "Apprentice Mechanic",
      img: "/src/assets/team-8.jpg",
    },
    {
      name: "Alice Johnson",
      role: "Lead Mechanic",
      img: "/src/assets/team-1.jpg",
    },
    {
      name: "Bob Williams",
      role: "Service Advisor",
      img: "/src/assets/team-2.jpg",
    },
    {
      name: "Catherine Brown",
      role: "Technician",
      img: "/src/assets/team-3.jpg",
    },
    {
      name: "David Wilson",
      role: "Customer Support",
      img: "/src/assets/team-4.jpg",
    },
    {
      name: "Eva Davis",
      role: "Parts Specialist",
      img: "/src/assets/team-5.jpg",
    },
    {
      name: "Frank Miller",
      role: "Quality Inspector",
      img: "/src/assets/team-6.jpg",
    },
    {
      name: "Grace Lee",
      role: "Workshop Manager",
      img: "/src/assets/team-7.jpg",
    },
    {
      name: "Henry Taylor",
      role: "Apprentice Mechanic",
      img: "/src/assets/team-8.jpg",
    },
  ];

  const [index, setIndex] = useState(0);

  const maxIndex = team.length - 1;

  const slideLeft = () => {
    if (index > 0) setIndex(index - 1);
  };

  const slideRight = () => {
    if (index < maxIndex) setIndex(index + 1);
  };

  return (
    <>
      {/* team section */}
      <section className="flex items-center gap-10 py-24 overflow-hidden pl-20">
        <div className="flex flex-col gap-6 w-[30%]">
          <div className="flex items-center gap-2">
            <img className="w-6" src="/src/assets/heading-icon.png" alt="" />
            <p className="heading-autofiix text-red-600 text-sm">OUR TEAM</p>
          </div>
          <h3 className="w-[60%] heading text-[60px] leading-snug">
            Meet the professional team
          </h3>
          <div className="flex items-center gap-2">
            <div>
              <Button
                text=""
                icon={CgArrowLongLeft}
                bg="bg-[#1e1e1e]"
                hoverBg="bg-red-600"
                textColor="text-white"
                hoverTextColor="text-white"
                padding="py-3 px-8"
                textSize="text-xs"
                rounded="rounded-none"
                onClick={slideLeft}
              />
            </div>
            <div>
              <Button
                text=""
                icon={CgArrowLongRight}
                bg="bg-[#1e1e1e]"
                hoverBg="bg-red-600"
                textColor="text-white"
                hoverTextColor="text-white"
                padding="py-3 px-8"
                textSize="text-xs"
                rounded="rounded-none"
                onClick={slideRight}
              />
            </div>
          </div>
        </div>
        {/* cards */}
        <div className="w-[70%] overflow-hidden">
          <div
            className="flex gap-8 transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${index * (CARD_WIDTH + GAP)}px)`,
            }}
          >
            {team.map((member, i) => (
              <div key={i} className="relative w-[250px] flex-shrink-0">
                <img
                  className="w-[250px] object-cover"
                  src={member.img}
                  alt={member.name}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-white/10 to-transparent"></div>

                <div className="absolute bottom-8 left-3 flex flex-col gap-1">
                  <p className="font-serif font-bold text-white text-2xl">
                    {member.name}
                  </p>
                  <p className="heading-autofiix text-gray-100 text-sm">
                    {member.role}
                  </p>
                </div>

                <div className="absolute top-3 right-3 bg-red-600 h-12 w-12 text-white flex items-center justify-center text-lg cursor-pointer">
                  +
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Team;
