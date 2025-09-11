// src/AlternatingSection.jsx
import React from "react";
import { FaCircleDot } from "react-icons/fa6";
import CTAButton from "./CTAButton";

// pass icon for title if needed
export default function AlternatingSection({
  image,
  imageRight = false,
  icon: Icon,
  title,
  intro,
  items
}) {
  return (
    <section className="bg-[#e6e6e6] py-20">
      <div
        className={`max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-10 items-center ${
          imageRight ? "md:[direction:rtl]" : ""
        }`}
      >
        {/* image */}
        <div className="flex justify-center">
          <img src={image} alt={title} className="max-w-full h-auto" />
        </div>

        {/* text */}
        <div className={`space-y-6 ${imageRight ? "md:[direction:ltr]" : ""}`}>
          <div className="flex items-center gap-3">
            {Icon && <Icon className="text-[#041229] text-3xl" />}
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug">
              {title}
            </h2>
          </div>
          <p className="text-gray-700 text-lg">{intro}</p>

          <div className="space-y-5">
            {items.map((item, i) => (
              <div key={i}>
                <div className="flex items-center gap-2">
                  <FaCircleDot className="text-[#041229]" />
                  <h3 className="font-semibold text-lg">{item.heading}</h3>
                </div>
                <p className="ml-6 text-gray-700">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <CTAButton />
          </div>
        </div>
      </div>
    </section>
  );
}
