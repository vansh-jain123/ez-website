import React from "react";
import { Link } from "react-router-dom";
import film from "/src/assets/images/film.png";
import branding from "/src/assets/images/branding.png";
import art from "/src/assets/images/art.png";
import pattern from "/src/assets/images/pattern.png";

export default function ServicesSection() {
  const services = [
    {
      title: "Film Production",
      img: film,
      rotate: "-rotate-3",
      link: "/film-production",
    },
    {
      title: "Branding",
      img: branding,
      rotate: "rotate-0",
      link: "/branding",
    },
    {
      title: "Art Curation",
      img: art,
      rotate: "rotate-3",
      link: "/art-curation",
    },
  ];

  return (
    <section className=" bg-[#fbeee5] py-20 min-h-screen flex flex-col text-center relative overflow-hidden">
      <h2 className="text-2xl md:text-3xl font-serif text-gray-800 mb-10">
        The storyboard reveals the breadth of our craft.
      </h2>

      <div className="flex flex-col md:flex-row justify-center items-center gap-10 px-8">
        {services.map((service, index) => (
          <Link
            key={index}
            to={service.link}
            className={`bg-white shadow-xl p-4 w-72 ${service.rotate} relative transform hover:scale-105 transition duration-300`}
          >
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-24 h-4 bg-[#d3c4a3] -rotate-3"></div>
            <img
              src={service.img}
              alt={service.title}
              className="w-full h-80 object-cover"
            />
            <p className="mt-3 text-lg font-medium text-gray-800">
              {service.title}
            </p>
          </Link>
        ))}
      </div>

      {/* Decorative border bottom */}
      <div className="absolute bottom-0 left-0 w-full">
        <img src={pattern} alt="border pattern" className="w-125" />
      </div>
       <div className="absolute bottom-0 left-125 w-full">
        <img src={pattern} alt="border pattern" className="w-125" />
      </div>
       <div className="absolute bottom-0 left-250 w-full">
        <img src={pattern} alt="border pattern" className="w-125" />
      </div>
      
    </section>
  );
}
