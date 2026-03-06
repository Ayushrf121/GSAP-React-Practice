import React from "react";
import "./Agence.css";
import ProjectImg from "../Components/projects/ProjectImg";

function Projects() {
  return (
    <section className="text-white py-24 px-6 md:px-20">

      {/* Heading */}
      <div className="max-w-4xl mx-auto text-center mb-20">

        <h2 className="text-[12vw] md:text-[6vw] uppercase font-bold tracking-tight">
          Projects
        </h2>

        <div className="w-24 h-[2px] bg-gray-500 mx-auto mt-6 mb-6"></div>

        <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto">
          A collection of projects showcasing my journey in development,
          experimentation, and building real-world interfaces.
        </p>

      </div>

      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">

        <ProjectImg img="https://images.unsplash.com/photo-1586281380117-5a60ae2050cc" />
        <ProjectImg img="https://images.unsplash.com/photo-1572177812156-58036aae439c" />
        <ProjectImg img="https://images.unsplash.com/photo-1542621334-a254cf47733d" />
        <ProjectImg img="https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
        <ProjectImg img="https://images.unsplash.com/photo-1527219525722-f9767a7f2884" />
        <ProjectImg img="https://images.unsplash.com/photo-1523726491678-bf852e717f6a" />

      </div>

    </section>
  );
}

export default Projects;