import React from "react";
import filmFrame from "/src/assets/images/film-frame.png";
import videoThumb from "/src/assets/images/film-V.png";
import leftArrow from "/src/assets/images/arrow-left.png";
import rightArrow from "/src/assets/images/arrow-right.png";
import leftDecor from "/src/assets/images/left-decor.png";
import rightDecor from "/src/assets/images/right-decor.png";
import designport from "/src/assets/images/design-port.png";

export default function PortfolioSection() {
  return (
   <section className="relative  bg-[#fbeee5] min-h-screen py-16 px-4 sm:py-20 sm:px-8 md:py-24 md:px-16 lg:px-24 text-center overflow-hidden">
  
  {/* <img
  src={leftDecor}
  alt="Camera Illustration"
  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
             w-16 sm:w-20 md:w-14 lg:w-12 opacity-100 select-none pointer-events-none"
/> */}


  {/* <img
    src={rightDecor}
    alt="Mandala Decoration"
    className="absolute right-0 bottom-0 w-20 sm:w-28 md:w-36 lg:w-40 opacity-60 hidden sm:block select-none pointer-events-none"
  /> */}

  
  <img
    src={designport}
    alt="DesignPort Decoration"
    className="absolute bottom-0 right-0 w-24  bg-[#fbeee5] sm:w-28 md:w-[11rem] lg:w-[13rem] opacity-90 select-none pointer-events-none"
  />


  <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-serif text-[#0c3c5d] mb-2 leading-tight">
    The Highlight Reel
  </h2>
  <p className="text-gray-600 mb-10 sm:mb-12 text-sm sm:text-base md:text-lg font-light">
    Watch the magic we’ve captured.
  </p>

  
  <div className="relative flex justify-center items-center mx-auto w-[95%] sm:w-[90%] md:w-[70%] lg:w-[60%] xl:w-[50%]">
    {/* Film Frame on Left Side */}
    <img
      src={filmFrame}
      alt="Film Frame Border"
      className="absolute -left-20 sm:-left-32 md:-left-48 lg:-left-60 top-1/2 -translate-y-1/2 w-[80px] sm:w-[120px] md:w-[160px] lg:w-[200px] opacity-95 select-none pointer-events-none hidden sm:block"
    />

    <div className="relative z-10 flex justify-center items-center w-[95%] sm:w-[90%] md:w-[80%] lg:w-[75%] xl:w-[70%]">
  {/* Left Arrow */}
  <button className="absolute left-[-1rem] sm:left-[-1.5rem] md:left-[-2rem] lg:left-[-2.5rem] top-1/2 -translate-y-1/2 hover:scale-110 transition">
    <img
      src={leftArrow}
      alt="Previous"
      className="w-4 sm:w-5 md:w-6 opacity-80"
    />
  </button>

  {/* Video Thumbnail */}
  <div className="relative w-full">
   <img
  src={videoThumb}
  alt="Highlight Video"
  className="w-[140%] sm:w-[150%] md:w-[160%] lg:w-[170%] h-auto object-cover rounded-md shadow-lg"
/>

  </div>

  {/* Right Arrow */}
  <button className="absolute right-[-1rem] sm:right-[-1.5rem] md:right-[-2rem] lg:right-[-2.5rem] top-1/2 -translate-y-1/2 hover:scale-110 transition">
    <img
      src={rightArrow}
      alt="Next"
      className="w-4 sm:w-5 md:w-6 opacity-80"
    />
  </button>
</div>

  </div>

  
  {/* <div className="flex justify-center my-16">
    <hr className="w-full border-t-[1.5px] border-[#e55b2d] opacity-70" />
  </div> */}
</section>

  );
}
