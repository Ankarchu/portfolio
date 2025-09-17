import React from "react";
import Me from "../assets/Me.jpeg";
const Hero = () => {
  return (
    <div className="relative flex flex-col md:flex-row w-full min-h-screen overflow-hidden lg:flex-row">

      {/* 🔵 Left / Blue */}
      <div className="bg-blue-800 w-full md:w-3/5 flex flex-col justify-center px-6 md:px-12 py-16 md:py-24">
        <h1 className="text-4xl md:text-6xl font-extrabold text-lime-300 mb-4">
          Frontend Developer.
        </h1>
        <p className="text-lime-100 max-w-md text-lg md:text-xl mt-10">
          I like to craft solid and scalable frontend products with great user experiences.
        </p>
        
       <div className="w-full lg:w-2/5">
 
       </div>

      <div className="flex flex-col lg:flex-row gap-8 mt-20 text-white text-lg md:text-xl iteams-max-w-3xl lg:pr-40">
        <p>Highly skilled at progressive enhancement, design systems & UI Engineering.</p>
        <p>Proven experience building successful products for clients across several countries.</p>
     </div>

       </div>

      {/* 🟡 Right / Yellow */}
         <div className="bg-lime-300 w-full lg:w-2/5 px-6 md:px-12 py-16 md:py-24">
        <p className="text-blue-900 text-1.5rem md:text-xl lg:text-left mb-">
          Proven experience building successful products for clients across several countries.
        </p>

        {/* 📱 Mobile-only Image */}
        <img
          src={Me}
          alt="Profile"
          className="block md:hidden w-full mt-8 rounded-xl shadow-xl"
        />
      </div>

      {/* 💻 Desktop Overlap Image */}
      <div
        className="
          lg:flex-row
          hidden md:block
          absolute
          top-1/2
          left-1/2
          -translate-y-1/2
          -translate-x-[5%]   /* shift right so it straddles blue + yellow */
          z-10
          w-72 lg:w-96
        "
      >
        <img
          src={Me}
          alt="Profile"
          className="w-full h-auto rounded-xl shadow-2xl"
        />

        {/* decorative white border behind image */}
        <div
          className="absolute inset-0 translate-x-4 translate-y-4
                     border-2 border-white rounded-xl -z-10"
        ></div>
      </div>
    </div>
  );
};

export default Hero;





