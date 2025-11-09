import React from "react";
import pattern from "/src/assets/images/pattern-ab.png"; 
import ted from "/src/assets/images/ted.png";
import coca from "/src/assets/images/cocacola.png";

export default function AboutUs() {
  return (
    <section className="relative  bg-[#fbeee5] min-h-screen py-28 px-8 md:px-20 text-gray-800 overflow-hidden flex flex-col justify-center">
      <div className="grid md:grid-cols-2 gap-12 text-center items-center relative z-10">
        <div className="text-center md:text-center">
          <h2 className="text-xl md:text-3xl font-serif mb-4">
            A montage of familiar faces and names.
          </h2>
          <p className="text-gray-700 leading-relaxed text-xl translate-x-25 mb-8 max-w-md mx-auto md:mx-0">
            Some stories come from the biggest names. Others begin with bold, rising voices.
            We’ve been fortunate to walk alongside both – listening, creating, and building
            stories that matter.
          </p>

          
          <div className="flex justify-center md:justify-start gap-6 mt-45 flex-wrap">
            {/* Card 1 */}
            <div className="bg-[#f5eac8] shadow-md px-12 py-12 transform -rotate-3">
              <h3 className="text-3xl font-bold text-[#0c3c5d]">85+</h3>
              <p className="text-sm text-[#e55b2d] mt-1">Projects</p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#f5eac8] shadow-md px-12 py-12 transform rotate-1 border-2 border-[#ffcc66]">
              <h3 className="text-3xl font-bold text-[#0c3c5d]">50+</h3>
              <p className="text-sm text-[#e55b2d] mt-1">Happy Clients</p>
            </div>

            {/* Card 3 */}
            <div className="bg-[#f5eac8] shadow-md px-12 py-12 transform rotate-3">
              <h3 className="text-3xl font-bold text-[#0c3c5d]">10+</h3>
              <p className="text-sm text-[#e55b2d] mt-1">Experts Team</p>
            </div>
          </div>
        </div>

        {/* Right Side Quote */}
        <div className="text-center md:text-left relative">
          <p className="italic text-[#0c3c5d] text-lg md:text-2xl translate-x-18 m-15leading-relaxed font-mono ">
            Every project is more than just a brief –<br /> 
            it’s a new chapter waiting to be written.<br />
            Together, we’ve crafted tales that inspire,<br />
            connect, and endure.
          </p>

        
          <div className="relative mt-20 md:mt-24">
            <img
              src={ted}
              alt="TED"
              className="absolute top-0 right-[38%] w-14 rotate-3"
            />
            <img
              src={coca}
              alt="Coca Cola"
              className="absolute top-12 left-[28%] w-20 -rotate-6"
            />
            {/* Decorative text */}
            <p className="absolute text-[#e55b2d] right-[12%] text-2xl transform-x-6 top-18 rotate-40 font-semibold opacity-70">
              ARION
            </p>
            <p className="absolute text-[#e55b2d] left-[18%]  text-2xl -rotate-50  -bottom-50 font-semibold opacity-70">
              DF
            </p>
            <img
              src={ted}
              alt="TED"
              className="absolute  right-[6%] -bottom-60 rotate-55 w-12 h-5 translate-x-7"
            />
          </div>
        </div>
      </div>

     
      <div className="absolute bottom-0 right-40 w-[75%] md:w-[25%] lg:w-[30%] z-0">
        <img
          src={pattern}
          alt="Mountain Pattern"
          className="w-full h-auto object-contain opacity-95"
        />
      </div>
    </section>
  );
}
