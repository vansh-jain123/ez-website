import React from "react";
import mandala from "/src/assets/images/mandala.png";
import logo from "/src/assets/images/vfilms-logo.png";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-[#fbeee5] text-center md:text-left px-4 sm:px-8 lg:px-20 py-16 sm:py-20 md:py-0 overflow-hidden">
      {/* Left Side - Mandala & Logo */}
      <div className="w-full md:w-1/2 flex flex-col items-center md:items-end relative mb-10 md:mb-0 md:pr-12 lg:pr-20 xl:pr-28">
        <div className="relative flex items-center justify-center">
          <img
            src={mandala}
            alt="Mandala"
            className="w-64 sm:w-80 md:w-96 lg:w-[28rem] opacity-70 object-contain"
          />
          <img
            src={logo}
            alt="V Films Logo"
            className="absolute w-28 sm:w-32 md:w-40 lg:w-48 object-contain"
          />
        </div>
      </div>

      {/*  Right Side - Text Content */}
      <div className="w-full md:w-1/2 flex flex-col justify-center md:pl-12 lg:pl-20 xl:pl-28 max-w-xl">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] xl:text-[2.75rem] italic text-gray-800 leading-snug font-serif tracking-tight">
          Varnan is where stories <br className="hidden sm:block" /> find their
          voice and form
        </h2>

        <div className="mt-5 inline-block px-3 text-2xl sm:px-4 py-1   font-semibold text-[#c24949]">
          Films · Brands · Art
        </div>

        <p className="mt-6 sm:mt-8 text-gray-700 leading-relaxed text-xs sm:text-sm md:text-base mx-auto md:mx-0 max-w-md">
          Since 2008, V's been telling stories — stories of people, their
          journeys, and the places that shape them. Some begin in polished
          boardrooms, others in humble village squares. But every story starts
          the same way — by listening with intention. V believes it takes trust,
          patience, and an eye for the unseen to capture what truly matters. V
          doesn’t just tell stories — V honors them.
        </p>
      </div>
    </section>
  );
}
