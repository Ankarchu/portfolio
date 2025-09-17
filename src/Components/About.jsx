import React from "react";
import Devill from "../assets/Devill.svg"; // path from About.jsx to assets

const About = () => {
  return (
    <section className="bg-[#4338CA] text-[#E0E7FF] min-h-screen flex items-center">
      <div className="container mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-8">
        
        {/* Left Text Block */}
        <div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-[#A3E635] mb-6">
            Hello, I’m <br /> Ankur Shukla
          </h1>
          <p className="text-lg leading-relaxed">
            I’m an MCA final-year student passionate about crafting clean and
            engaging web interfaces. Currently exploring{" "}
            <span className="font-semibold">
              React, Tailwind CSS, and modern JavaScript
            </span>{" "}
            to build fast, accessible, and visually appealing user experiences.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            As a fresher, I’m eager to start my career in frontend development,
            collaborate with creative teams, and grow into a full-stack role.
          </p>
        </div>

        {/* Right Illustration */}
        <div className="flex justify-center items-center">
          <img
            src={Devill}
            alt="Dev illustration"
            className="w-72 md:w-96"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
