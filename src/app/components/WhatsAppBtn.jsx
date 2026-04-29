"use client";
// src/components/WhatsAppButton.jsx
import React from "react";
// import whatsappImg from "/whatsapp.png";

const whatsappNumber = "923244748625";

const WhatsAppBtn = () => {
  const handleClick = () => {
    const message = encodeURIComponent(
      "Hello! I recently visited Alliance Group Bodyshop and saw your services. I am very interested and would like to know more about them. Could you please provide me with more details? Thank you!",
    );
    const url = `https://wa.me/${whatsappNumber}?text=${message}`;
    window.open(url, "_blank");
  };

  return (
    <div
      onClick={handleClick}
      className="fixed bottom-5 right-5 w-16 h-16 cursor-pointer z-50"
    >
      <img
        src="/whatsapp.png"
        alt="WhatsApp"
        className="w-full h-full object-cover"
      />
    </div>
  );
};

export default WhatsAppBtn;
