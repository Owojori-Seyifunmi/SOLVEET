import React from "react";
import { FaCircleDot } from "react-icons/fa6";
import { RiFilter3Fill } from "react-icons/ri"; // funnel-like icon
import CTAButton from "./CTAButton";

export default function CaptureLeadsSection() {
  return (
    <section className="bg-[#e6e6e6] py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-10 items-center">
        {/* --- left text --- */}
        <div className="space-y-6">
          {/* Title with funnel icon */}
          <div className="flex items-center gap-3">
            <RiFilter3Fill className="text-[#041229] text-3xl" />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug">
              Capture New Leads
            </h2>
          </div>

          <p className="text-gray-700 text-lg">
            Solveet is a Full Suite Platform for Marketers. Included in the Platform is a full
            featured Page Builder to capture leads.
          </p>

          {/* Subtopics */}
          <div className="space-y-5">
            <div>
              <div className="flex items-center gap-2">
                <FaCircleDot className="text-[#041229]" />
                <h3 className="font-semibold text-lg">Create Full Websites, Funnels & Landing Pages</h3>
              </div>
              <p className="ml-6 text-gray-700">
                Our intuitive platform allows you to create full featured websites with custom menus.
                Create high-performing and captivating landing pages all in one place!
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <FaCircleDot className="text-[#041229]" />
                <h3 className="font-semibold text-lg">Drag & Drop Surveys And Forms</h3>
              </div>
              <p className="ml-6 text-gray-700">
                Built right in is the ability to capture leads through Surveys and capture forms. You
                can integrate directly with our page builder or embed them on your own sites.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <FaCircleDot className="text-[#041229]" />
                <h3 className="font-semibold text-lg">Online Appointment Scheduling</h3>
              </div>
              <p className="ml-6 text-gray-700">
                The major step for many businesses is to capture appointments and request
                appointments. We've built our own calendar application within HighLevel so you can
                capture the appointment all in one straightforward flow.
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="pt-4">
            <CTAButton />
          </div>
        </div>

        {/* --- right image --- */}
        <div className="flex justify-center">
          <img
            src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/knES3eSWYIsc5YSZ3YLl/media/689a02cfd7fbaf9904a9d6cc.png"
            alt="Capture New Leads"
            className="max-w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}
