import React from "react";
import { Link, useNavigate } from "react-router-dom";
import film from "/src/assets/images/film-pro.png";

export default function FilmProduction() {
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

      
      <h2 className="text-2xl md:text-3xl italic text-center font-serif text-gray-800 mt-12 md:mt-0">
        “Filmmaking is a chance to live many lifetimes.” – Robert Altman
      </h2>
      {/* <div className="w-20 h-0.5 bg-[#0c3c5d] mx-auto mt-4 mb-10"></div> */}

     
      <div className="flex flex-col md:flex-row justify-center items-center gap-12 mt-10">
        {/* Image Card */}
        <div className="bg-white shadow-lg p-4 w-80">
          <img src={film} alt="Film Production" className="w-full object-cover" />
          <p className="mt-3 text-lg font-medium text-gray-900">Film Production</p>
        </div>

        {/* Text Section */}
        <div className="max-w-lg text-left leading-relaxed">
          <p className="text-gray-800 mb-4">
            Who says films are just an escape? We see them as a way to live many lives – to feel,
            to explore, and to tell stories that stay. And with each film, we carry new memories
            and new reasons to keep creating.
          </p>

          <p className="text-gray-800 font-medium mb-2">V crafts:</p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Documentaries</li>
            <li>Corporate Videos</li>
            <li>2D Animation Videos</li>
            <li>3D Animation Videos</li>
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
