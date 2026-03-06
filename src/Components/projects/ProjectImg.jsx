import React from "react";

function ProjectImg({ img }) {
  return (
    <div className="group relative overflow-hidden rounded-xl cursor-pointer">

      <img
        src={img}
        alt="Project"
        className="w-full h-[300px] object-cover transition-transform duration-500 group-hover:scale-110"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center">

        <h3 className="text-xl font-semibold tracking-wide">
          View Project
        </h3>

      </div>

    </div>
  );
}

export default ProjectImg;