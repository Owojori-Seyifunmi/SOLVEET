import React from "react";

// import your logos
import activecampaign from "../assets/activecampaign.png";
import ironfunnel from "../assets/ironfunnel.png";
import mailchimp from "../assets/mailchimp.png";
import hubspot from "../assets/hubspot.png";
import zoho from "../assets/zoho.png";
import calendly from "../assets/calendly.png";
import kartra from "../assets/kartra.png";

// logo positions around the circles
const logos = [
  { src: activecampaign, top: "15%", left: "20%" },
  { src: ironfunnel,     top: "30%", left: "75%" },
  { src: mailchimp,      top: "70%", left: "15%" },
  { src: hubspot,        top: "12%", left: "50%" },
  { src: zoho,           top: "65%", left: "70%" },
  { src: calendly,       top: "45%", left: "10%" },
  { src: kartra,         top: "40%", left: "85%" },
];

export default function SolveetSection() {
  return (
    <section className="relative overflow-hidden bg-[#041229] text-center">
      {/* --- concentric circles background --- */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g transform="translate(600,300)">
          <circle r="160" stroke="rgba(255,255,255,0.1)" strokeWidth="1.2" fill="none" />
          <circle r="260" stroke="rgba(255,255,255,0.1)" strokeWidth="1.2" fill="none" />
          <circle r="380" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" fill="none" />
        </g>
      </svg>

      {/* --- headline + paragraph --- */}
      <div className="relative z-10 mx-auto max-w-3xl px-6 pt-28">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight">
          Solveet: Everything <br className="hidden sm:inline" />
          You Need To Succeed.
        </h2>
        <p className="mt-6 text-lg text-white/80">
          We help you consolidate all of your marketing tools.
        </p>
      </div>

      {/* --- floating logos --- */}
      {logos.map((logo, idx) => (
        <div
          key={idx}
          className="absolute hidden sm:block z-10 animate-float"
          style={{
            top: logo.top,
            left: logo.left,
            transform: "translate(-50%,-50%)",
          }}
        >
          <div className="relative flex items-center justify-center rounded-full p-3 bg-white/5 backdrop-blur-sm shadow-lg">
            <img src={logo.src} alt="" className="h-10 w-10 object-contain" />
          </div>
        </div>
      ))}

      {/* --- Questions/Answers --- */}
      <div className="relative z-10 mx-auto max-w-3xl px-6 pb-24 mt-12 space-y-10 text-left text-white">
        <div>
          <h3 className="text-xl font-semibold">Do you want more customers?</h3>
          <p className="mt-2 text-white">
            With the support of our community, you will know the best strategies the most
            successful digital marketers are using to make a ton of money online.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-semibold">Do you want to keep your clients longer?</h3>
          <p className="mt-2 text-white">
            With our all-in-one marketing and sales platform, you will be able to keep your
            tools in one place (while saving a fortune) and streamline your entire delivery
            process so you can focus on keeping your clients happy.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-semibold">Do you want to scale your business?</h3>
          <p className="mt-2 text-white">
            HighLevel will help you grow your business by connecting you with the most
            successful digital marketers on the planet who will be able to help you close
            more deals or allow you to offer more services.
          </p>
        </div>
      </div>
    </section>
  );
}
