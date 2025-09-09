import React from "react";
import featuresImage from "../assets/features.png"; // adjust path if needed

export default function FeaturesSection() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 flex justify-center">
        <img
          src={featuresImage}
          alt="Features"
          className="max-w-8/12 h-auto"
        />
      </div>
    </section>
  );
}
