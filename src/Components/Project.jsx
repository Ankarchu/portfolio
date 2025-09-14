import React from "react";
import { FaReact, FaShoppingCart, FaTasks } from "react-icons/fa";

const projects = [
  {
    title: "Portfolio Website",
    description: "A responsive portfolio website built with React & Tailwind CSS.",
    icon: FaReact,
    link: "https://yourportfolio.com",
  },
  {
    title: "E-commerce Store",
    description: "An online store with cart, product filtering, and checkout.",
    icon: FaShoppingCart,
    link: "https://yourecommerce.com",
  },
  {
    title: "Todo App",
    description: "A productivity app to manage tasks with React hooks.",
    icon: FaTasks,
    link: "https://yourtodoapp.com",
  },
];

const Project = () => {
  return (
    <section className="py-16 bg-[#1E293B] text-white">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">
          My Latest Projects
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const IconComponent = project.icon;
            return (
              <a
                key={index}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl shadow-lg overflow-visible transform hover:scale-105 transition-transform duration-300"
              >
                {/* Icon Container */}
                <div className="flex justify-center items-center h-40 sm:h-48 md:h-56">
                  <IconComponent size={60} className="text-white" />
                </div>

                {/* Title & Description */}
                <div className="p-5">
                  <h3 className="text-xl font-semibold mb-2 break-words">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base">{project.description}</p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Project;
