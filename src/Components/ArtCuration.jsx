import React from "react";
import { Link, useNavigate } from "react-router-dom";
import art from "/src/assets/images/art-curation.png";

export default function ArtCuration() {
  const navigate = useNavigate();

  return (
    <section className="relative  bg-[#fbeee5] py-20 px-8 text-gray-900 min-h-screen overflow-hidden">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-40 left-40 flex items-center gap-1 text-[#d46c54] border border-[#d46c54] px-3 py-1 rounded-full text-sm hover:bg-[#d46c54] hover:text-white transition"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2"
          stroke="currentColor"
          className="w-4 h-4"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </button>


      <h2 className="text-2xl md:text-3xl text-center italic font-serif text-gray-800 mt-12 md:mt-0">
        “V take art where it belongs, to the people.” – Vernita Verma
      </h2>
      {/* <div className="w-48 h-0.5 bg-[#0c3c5d] mx-auto mt-2 mb-10"></div> */}

    
      <div className="flex flex-col md:flex-row justify-center items-center gap-12 mt-10">
        
        <div className="bg-white shadow-lg p-4 w-80">
          <img src={art} alt="Art Curation" className="w-full object-cover" />
          <p className="mt-3 text-lg font-medium text-gray-900">Art Curation</p>
        </div>

        {/* Text Content */}
        <div className="max-w-lg text-left leading-relaxed">
          <p className="text-gray-800 mb-4">
            Art isn’t meant to sit on distant walls – it’s meant to breathe, to travel, to belong.
            Through every festival, every performance, and every gathering, we help stories find
            their stage and their people.
          </p>

          <p className="text-gray-800 font-medium mb-2">V curates:</p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Art Festivals</li>
            <li>Live Performances</li>
            <li>Community Events</li>
            <li>Cultural Storytelling</li>
          </ul>

          {/* Explore Now Button */}
          <Link
            to="/"
            className="flex items-center gap-2 mt-8 text-[#d46c54] hover:text-[#b84a36] font-medium"
          >
            Explore Now
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
