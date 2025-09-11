import React, { useState } from "react";
import { FiZap, FiPlay, FiVolume2, FiMaximize } from "react-icons/fi";
import { BsChatDotsFill } from "react-icons/bs";
import Top from "./components/Top.jsx";
import PopupForm from "./components/PopupForm.jsx";
import Header from "./components/Header";
import HeroBadge from "./components/HeroBadge.jsx";
import HeroTitle from "./components/HeroTitle.jsx";
import CTAButton from "./components/CTAButton.jsx";

import GrowBusinessSection from "./components/GrowBusinessSection.jsx";
import SolveetSection from "./components/SolveetSection.jsx";
import MarketingEngineSection from "./components/arketingEngineSection.jsx";
import CaptureLeadsSection from "./components/CaptureLeadsSection.jsx";

import AlternatingSection from "./components/AlternatingSection.jsx"; 
import { sections } from "./sectionsData.js"; // import the sections data
import FeaturesSection from "./components/Features.jsx";
import PricingSection from "./components/PricingSection.jsx";
import Footer from "./components/Footer.jsx";

function VideoMock() {
  return (
    <div className="relative overflow-hidden rounded-3xl shadow-2xl">
      {/* video surface */}
      <div
        className="h-[360px] w-full"
        style={{
          background:
            "radial-gradient(120% 120% at 80% 20%, #11467E 0%, #0E1E34 100%)",
        }}
      >
        {/* (optional) center funnel placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative h-56 w-56">
            {/* simple funnel wedges */}
            <div className="absolute left-1/2 top-0 -translate-x-1/2 h-8 w-40 rounded-b-2xl bg-white/20" />
            <div className="absolute left-1/2 top-10 -translate-x-1/2 h-8 w-36 rounded-b-2xl bg-white/16" />
            <div className="absolute left-1/2 top-20 -translate-x-1/2 h-8 w-32 rounded-b-2xl bg-white/14" />
            <div className="absolute left-1/2 top-28 -translate-x-1/2 h-8 w-28 rounded-b-2xl bg-white/12" />
            <div className="absolute left-1/2 top-36 -translate-x-1/2 h-8 w-24 rounded-b-2xl bg-white/10" />
          </div>
        </div>
      </div>

      {/* fake controls bar */}
      <div className="flex items-center gap-4 bg-black/60 px-4 py-3 text-white">
        <button className="p-1 hover:opacity-80" aria-label="Play">
          <FiPlay />
        </button>
        <button className="p-1 hover:opacity-80" aria-label="Volume">
          <FiVolume2 />
        </button>
        {/* progress bar */}
        <div className="mx-2 h-1 flex-1 rounded bg-white/20">
          <div className="h-1 w-1/3 rounded bg-white" />
        </div>
        <button className="p-1 hover:opacity-80" aria-label="Full screen">
          <FiMaximize />
        </button>
      </div>
    </div>
  );
}



export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-hero">
      <Top onOpenForm={() => setOpen(true)} />

      <PopupForm isOpen={open} onClose={() => setOpen(false)} />

      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <Header />

        <main className="grid items-center gap-12 py-8 lg:grid-cols-2">
          {/* left column */}
          <section>
            <HeroBadge />
            <HeroTitle />
            <CTAButton onOpenForm={() => setOpen(true)} />
          </section>

          {/* right column: video */}
          <section className="relative">
            <VideoMock />
          </section>
        </main>

        <GrowBusinessSection />
      </div>

      {/* other sections */}
      <SolveetSection />
      <MarketingEngineSection />
      <CaptureLeadsSection />

      {/* 7 alternating sections */}
      {sections.map((sec, i) => (
        <AlternatingSection
          key={i}
          {...sec}
          imageRight={i % 2 !== 0}
        />
      ))}
      <FeaturesSection />
      <PricingSection />
      <Footer />
    </div>
  );
}
