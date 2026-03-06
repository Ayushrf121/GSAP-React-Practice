import React from "react";
import MoveLinks from "../links/MoveLinks";
import { Link } from "react-router-dom";

export default function FullScreenNav({ fScreenXBtn }) {

  const HomePageAccess = () => {
    fScreenXBtn(false);
  };

  return (
    <div
      id="fullscreenNav"
      className="fixed inset-0 bg-black z-50 overflow-hidden"
    >

      {/* Close Button */}
      <div
        onClick={HomePageAccess}
        className="
        absolute top-3 right-4
        text-4xl sm:text-6xl
        text-white cursor-pointer
        hover:text-[#D3FD50]
        "
      >
        ✕
      </div>

      {/* Links Container */}
      <div
        id="allLinks"
        className="
        pt-24
        sm:pt-32
        flex flex-col
        "
      >

        {/* Projects */}
        <Link to="/projects">
          <div className="links bg-[#D3FD50] border-t border-white relative">
            <h1 className="
            font-sans
            text-center
            uppercase
            py-6
            text-3xl
            sm:text-5xl
            md:text-6xl
            ">
              Projects
            </h1>

            <MoveLinks img1="projectImg1.jpg" img2="projectImg2.jpg" title="Go For The Project"/>
          </div>
        </Link>

        {/* Contact */}
        <Link to="/contact">
          <div className="links bg-[#D3FD50] border-t border-white relative">
            <h1 className="
            font-sans
            text-center
            uppercase
            py-6
            text-3xl
            sm:text-5xl
            md:text-6xl
            ">
              Contact
            </h1>

            <MoveLinks img1="contactImg1.jpg" img2="contactImg2.jpg" title="Get in Touch with Us"/>
          </div>
        </Link>

        {/* Blog */}
        <Link to="/blog">
          <div className="links bg-[#D3FD50] border-t border-white relative p-4 border-b">
            <h1 className="
            font-sans
            text-center
            uppercase
            py-6
            text-3xl
            sm:text-5xl
            md:text-6xl
            ">
              Blog
            </h1>

            <MoveLinks img1="blogImg1.jpg" img2="blogImg2.jpg" title="Explore Our Blog"/>
          </div>
        </Link>

        {/* Agence */}
        <Link to="/agence">
          <div className="links bg-[#D3FD50] border-t border-white relative">
            <h1 className="
            font-sans
            text-center
            uppercase
            py-6
            text-3xl
            sm:text-5xl
            md:text-6xl
            ">
              Agence
            </h1>

            <MoveLinks img1="agenceImg1.jpg" img2="agenceImg2.jpg" title="Meet Our Agency"/>
          </div>
        </Link>
      </div>
    </div>
  );
}