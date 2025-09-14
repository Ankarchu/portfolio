import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-slate-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        {/* ---------- Logo ---------- */}
        <div className="text-2xl font-bold">Konia</div>

        {/* ---------- Hamburger Button (mobile only) ---------- */}
        <div className="md:hidden">
          <button
            aria-label="Toggle menu"
            onClick={() => setIsOpen(!isOpen)}
            className="focus:outline-none"
          >
            <div className="w-6 h-1 bg-[#FF9933] mb-1"></div>
            <div className="w-6 h-1 bg-white mb-1"></div>
            <div className="w-6 h-1 bg-[#138808]"></div>
          </button>
        </div>

        {/* ---------- Nav Links ---------- */}
        <div
          className={`${
            isOpen ? "flex" : "hidden"
          } z-20 flex-col md:flex md:flex-row md:space-x-4
             absolute md:static bg-blue-800 md:bg-transparent
             top-16 left-0 w-full md:w-auto transition-all duration-300`}
        >
          <a href="#home" className="block px-4 py-2 hover:text-white">
            Home
          </a>
          <a href="#about" className="block px-4 py-2 hover:text-gray-300">
            About
          </a>
          <a href="#services" className="block px-4 py-2 hover:text-gray-300">
            Services
          </a>
          <a href="#contact" className="block px-4 py-2 hover:text-gray-300">
            Contact
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
