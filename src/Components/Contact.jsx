import React, { useState } from "react";
import topRightDecor from "/src/assets/images/design-con-upper.png";
import bottomLeftDecor from "/src/assets/images/design-con-bottom.png";

export default function Contact() {
  // Form data and status
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState("");


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  
  const handleSubmit = async (e) => {
    e.preventDefault();


    if (!formData.name || !formData.email || !formData.message) {
      setStatus("⚠️ Please fill all required fields.");
      return;
    }

    if (!validateEmail(formData.email)) {
      setStatus("⚠️ Please enter a valid email address.");
      return;
    }

    try {
      const response = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("✅ Form Submitted Successfully!");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("❌ Submission failed. Please try again.");
      }
    } catch (error) {
      setStatus("⚠️ Something went wrong. Please try again later.");
    }
  };

  return (
  <section className="relative  bg-[#fbeee5] py-16 sm:py-20 lg:py-28 px-4 sm:px-8 md:px-16 lg:px-20 overflow-hidden">
 
  <img
    src={bottomLeftDecor}
    alt="Bottom Left Decoration"
    className="absolute bottom-0 left-0 w-40 sm:w-52 md:w-72 lg:w-80 opacity-70 select-none pointer-events-none"
  />
  <img
    src={topRightDecor}
    alt="Top Right Decoration"
    className="absolute top-0 right-0 w-48 sm:w-64 md:w-80 lg:w-[350px] opacity-70 select-none pointer-events-none"
  />

 
  <div className="relative grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20 items-start">
 
    <div className="text-left text-[#111] mt-4 sm:mt-6 md:mt-16 font-medium mx-2 sm:mx-6 md:ml-14 lg:ml-20 leading-relaxed">
      <p className="text-sm sm:text-base md:text-lg mb-2">
        Whether you have an idea, a question, or simply want to explore how V can work together, V’re just a message away.
      </p>
      <p className="text-sm sm:text-base md:text-lg mb-2">
        Let’s catch up over coffee.
      </p>
      <p className="text-sm sm:text-base md:text-lg">
        Great stories always begin with a good conversation.
      </p>
    </div>

    
    <div className="text-left relative z-10 md:pl-6 lg:pl-12">
      
      <h2 className="font-serif text-xl sm:text-2xl md:text-3xl lg:text-4xl text-[#0c3c5d] mb-2 md:mb-3">
        Join the Story
      </h2>
      <p className="text-gray-700 mb-6 md:mb-10 text-sm sm:text-base md:text-lg">
        Ready to bring your vision to life? Let’s talk.
      </p>

      <form
        onSubmit={handleSubmit}
        className="space-y-3 w-full max-w-sm sm:max-w-md md:max-w-lg"
      >
        <input
          type="text"
          name="name"
          placeholder="Your name*"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-3 sm:p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e55b2d] text-sm sm:text-base"
        />
        <input
          type="email"
          name="email"
          placeholder="Your email*"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-3 sm:p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e55b2d] text-sm sm:text-base"
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full p-3 sm:p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e55b2d] text-sm sm:text-base"
        />
        <textarea
          name="message"
          placeholder="Your message*"
          rows="4"
          value={formData.message}
          onChange={handleChange}
          className="w-full p-3 sm:p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e55b2d] text-sm sm:text-base resize-none"
        ></textarea>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-[#e55b2d] text-white px-8 py-2 sm:py-3 rounded-full hover:bg-[#c94d24] transition shadow-md text-sm sm:text-base font-semibold"
        >
          Submit
        </button>

        {/*  Status Message  */}
        {status && (
          <p className="mt-3 text-[#0c3c5d] text-sm sm:text-base font-semibold">
            {status}
          </p>
        )}
      </form>

      {/*  Contact Info  */}
      <div className="flex flex-col sm:flex-row justify-start items-center gap-2 sm:gap-3 text-sm sm:text-base mt-8 font-medium text-[#e55b2d]">
        <a
          href="mailto:vernita@varnamfilms.co.in"
          className="hover:underline break-all"
        >
          vernita@varnamfilms.co.in
        </a>
        <span className="hidden sm:inline text-gray-400">|</span>
        <a href="tel:+919873684567" className="hover:underline">
          +91 98736 84567
        </a>
      </div>
    </div>
  </div>
</section>


  );
}
