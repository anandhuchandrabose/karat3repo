// VideoBackground.jsx
import React from "react";

const VideoBackground = () => {
  const videoStyle: React.CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    objectFit: "cover",
    zIndex: -1,
  filter: "blur(3px)",
  };

  const handleError = (e: React.SyntheticEvent<HTMLVideoElement, Event>) => {
    console.error("Video failed to load:", e);
  };

  const handleLoaded = () => {
    console.log("Video loaded successfully");
  };

  return (
    <video
      autoPlay
      loop
      muted
      style={videoStyle}
      onError={handleError} // Log errors if video fails
      onLoadedData={handleLoaded} // Confirm video loads
    >
      {/* Test with a known working online video */}
      {/* <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" /> */}
      {/* Replace with your local file once confirmed working */}
      <source src="/kkv.mp4" type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
};

export default VideoBackground;