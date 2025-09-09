import React, { useState } from "react";

const PopupForm = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);

  if (!isOpen) return null; // do not render if closed

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>

        {/* Title */}
        <h2 className="text-center font-bold text-2xl text-[#10243c]">
          Start Your 30 Day Free Trial Today!
        </h2>

        {/* Steps */}
        <p className="mt-2 text-center text-gray-600">
          {step === 1 ? "Step 1: Tell Us About Your Business" : "Step 2: Trial Details"}
        </p>

        {/* FORM */}
        <form className="mt-6 space-y-4">
          {step === 1 && (
            <>
              <input
                type="text"
                placeholder="Company Name..."
                className="w-full rounded-md border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Full Name..."
                className="w-full rounded-md border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
              />
              <input
                type="email"
                placeholder="Email Address..."
                className="w-full rounded-md border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
              />
              <input
                type="tel"
                placeholder="Phone Number..."
                className="w-full rounded-md border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
              />

              <button
                type="button"
                onClick={() => setStep(2)}
                className="mt-4 w-full rounded-md bg-[#10243c] py-3 font-semibold text-white hover:bg-[#0c1b2e]"
              >
                Go To Step #2
              </button>

              <label className="mt-2 flex items-center gap-2 text-sm text-gray-700">
                <input type="checkbox" className="h-4 w-4" />
                Receive updates, news, and offers via email and text
              </label>
            </>
          )}

          {step === 2 && (
            <>
              {/* Step 2 fields — you can add your trial detail fields here */}
              <input
                type="text"
                placeholder="Your desired subdomain..."
                className="w-full rounded-md border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
              />
              {/* Add more fields as needed */}

              <button
                type="submit"
                className="mt-4 w-full rounded-md bg-green-600 py-3 font-semibold text-white hover:bg-green-700"
              >
                Submit Trial
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
};

export default PopupForm;
