import React from "react";
import { FaCircleDot } from "react-icons/fa6";
import CTAButton from "./CTAButton"; // your existing button component

export default function MarketingEngineSection() {
  return (
    <section className="bg-[#e6e6e6] py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-10 items-center">
        {/* --- left image --- */}
        <div className="flex justify-center mt-[-100px]">
          <img
            src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/XYDVf4eXrItPdyGhgWMk/media/686eaf8967799013f03de51d.png"
            alt="Digital Marketing Engine"
            className="max-w-full h-auto"
          />
        </div>

        {/* --- right text --- */}
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug">
            Building The Digital <br /> Marketing Engine Close
          </h2>
          <p className="text-gray-700 text-lg">
            Use our built in tools to collect payments, schedule appointments, and track analytics!
            Capture, nurture and close are like subtopics — all the tools you need in one platform
            without having to “duct-tape” multiple platforms together!
          </p>

          {/* --- subtopics --- */}
          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-2">
                <FaCircleDot className="text-[#041229]" />
                <h3 className="font-semibold text-lg">Capture</h3>
              </div>
              <p className="ml-6 text-gray-700">
                Capture leads using our landing pages, surveys, forms, calendars, inbound phone system & more!
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <FaCircleDot className="text-[#041229]" />
                <h3 className="font-semibold text-lg">Nurture</h3>
              </div>
              <p className="ml-6 text-gray-700">
                Automatically message leads via voicemail, forced calls, SMS, emails, FB Messenger & more!
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <FaCircleDot className="text-[#041229]" />
                <h3 className="font-semibold text-lg">Close</h3>
              </div>
              <p className="ml-6 text-gray-700">
                Close deals faster with pipeline tracking, built-in payments, appointment scheduling,
                and analytics!
              </p>
            </div>
          </div>

          {/* --- CTA Button at bottom --- */}
          <div className="pt-4">
            <CTAButton />
          </div>
        </div>
      </div>
    </section>
  );
}
