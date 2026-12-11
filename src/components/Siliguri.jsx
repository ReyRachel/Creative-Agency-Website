import React, { useEffect, useState } from "react";
import Globe from "./magicui/globe/globe";

export function GlobeDemo() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      console.log(`isMobile: ${window.innerWidth <= 768}`);
    };

    // Initial check
    handleResize();

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <div className="flex items-center justify-center min-h-full bg-background">
        <div className="relative flex h-full w-full max-w-[32rem] items-center justify-center overflow-hidden rounded-lg bg-background px-8 pb-40 pt-8 md:pb-64 mb-24 mt-8 md:shadow-xl">
          <div className="flex flex-col text-center">
            <p className="text-base font-bold">Based out of </p>
            <span className="pointer-events-none whitespace-pre-wrap bg-gradient-to-b from-black to-gray-300/80 bg-clip-text text-center text-8xl font-semibold leading-none text-transparent dark:from-white dark:to-slate-900/10">
              Siliguri
            </span>
          </div>

          <Globe className="top-28" />

          <div className="pointer-events-none absolute inset-0 h-full bg-[radial-gradient(circle_at_50%_200%,rgba(0,0,0,0.2),rgba(255,255,255,0))]" />
        </div>
      </div>
      <div className="w-full bg-[#ffffff] h-1 -mt-24"></div>
    </>
  );
}
