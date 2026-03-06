import React, { useState } from "react";
import Navbar from "../Components/navigation/Navbar";
import FullScreenNav from "../Components/navigation/FullScreenNav";
import Video from "../Components/home/Video";
import HomeHeroText from "../Components/home/HomeHeroText";
import HomeBottomText from "../Components/home/HomeBottomText";

function Home() {

  const [isVisible, setIsVisible] = useState(false);

  const handleNavBtnState = (data) => {
    setIsVisible(data);
  };

  const handleFullScreenNavX = (data) => {
    setIsVisible(data);
  };

  return (
    <div className="relative w-screen min-h-screen overflow-hidden">

      {/* Navbar */}
      <Navbar navButtonState={handleNavBtnState} />

      {/* Full Screen Navigation */}
      {isVisible && (
        <FullScreenNav fScreenXBtn={handleFullScreenNavX} />
      )}

      {/* Background Video */}
      <div className="fixed inset-0 -z-10">
        <Video />
      </div>

      {/* Main Content */}
      <div className="relative min-h-screen flex flex-col justify-between px-4 md:px-10 pt-24 pb-10">

        <HomeHeroText />

        <HomeBottomText />

      </div>

    </div>
  );
}

export default Home;