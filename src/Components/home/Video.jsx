import React from "react";

function Video() {
  return (
    <video
      autoPlay
      muted
      loop
      playsInline
      className="absolute inset-0 w-full h-full object-cover"
      src="/293788_large.mp4"
    />
  );
}

export default Video;