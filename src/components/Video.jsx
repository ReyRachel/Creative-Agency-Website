import React from "react";

export default function Video() {
  return (
    <div
      data-scroll
      data-scroll-section
      data-scroll-speed=".2"
      className="bg-zinc-900 h-56 mb-72 px-2 md:mb-96"
    >
      <video
        className="w-full md:h-auto rounded-3xl h-screen pb-20 pt-10 md:py-20 object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source
          src="https://cdn.sanity.io/files/r115idoc/production/e6c96f670e213e30745b9a18de7bba5c74597498.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}
