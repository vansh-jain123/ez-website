import React from "react";
import indiaGate from "/src/assets/images/india-gate.png";
import silhouettes from "/src/assets/images/body.png";
import arrowLeft from "/src/assets/images/upper-arrow.png";
import arrowRight from "/src/assets/images/bottom-arrow.png";
import noteImage from "/src/assets/images/about-note.png";
import side from "/src/assets/images/side.png";

export default function AboutTeam() {
  const handleScrollToPortfolio = () => {
    const portfolioSection = document.getElementById("portfolio");
    if (portfolioSection)
      portfolioSection.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative  bg-[#fbeee5] min-h-screen py-24 px-8 overflow-hidden">
      <img
        src={noteImage}
        alt="About V Films note"
        className="absolute top-6 left-35 w-[360px] md:w-[440px] -rotate-2 drop-shadow-xl"
      />

      {/* India Gate */}
      <img
        src={indiaGate}
        alt="India Gate"
        className="absolute bottom-0 left-10 w-[250px] md:w-[330px]"
      />

      <div className="absolute left-[24rem] bottom-[10rem] md:left-[28rem] md:bottom-[17rem] text-[#0c3c5d] italic font-serif text-sm md:text-lg text-left flex flex-col items-start">
        <img
          src={arrowRight}
          alt="branding arrow"
          className="w-28 md:w-36 rotate-[10deg] translate-x-18 mb-2 opacity-90"
        />

        <span>Branding Experts</span>
      </div>

      <div className="relative mx-auto  max-w-[1200px]">
        <div className="relative ml-auto mr-[5vw] md:mr-[10vw] w-[45vw] max-w-[580px] min-w-[420px] translate-y-10 md:translate-y-12">
          <img
            src={silhouettes}
            alt="Team silhouettes"
            className="w-full h-auto scale-[0.8] object-contain select-none pointer-events-none"
          />

          <div className="absolute top-[-15%] left-[35%] text-[#0c3c5d] italic font-serif text-sm md:text-lg text-center">
            Film Makers
            <img
              src={arrowLeft}
              alt="film makers arrow"
              className="w-16 md:w-20 rotate-[15deg] mt-1 opacity-90"
            />
          </div>

          <div className="absolute bottom-[60%] -right-[20%] text-[#0c3c5d] italic font-serif text-sm md:text-lg text-right">
            Art Curators
            <img
              src={side}
              alt="art curators arrow"
              className="w-14 md:w-18  -rotate-[5deg] -translate-x-18 mt-2 ml-auto opacity-90"
            />
          </div>
        </div>
      </div>

      {/* Text & Button */}
      <div className="mt-14 md:mt-35 text-right pr-50 md:pr-75">
        <p className="font-serif text-[#0b3450] text-lg md:text-2xl whitespace-nowrap inline-block">
          Take a closer look at the stories V bring to life.
        </p>
        <div className="flex justify-end">
          <button
            onClick={handleScrollToPortfolio}
            className="mt-3 mr-[15%] bg-[#e55b2d] text-white px-6 py-2 rounded-full text-sm md:text-base hover:bg-[#c94d24] transition shadow-md"
          >
            View Portfolio
          </button>
        </div>
      </div>
    </section>
  );
}
