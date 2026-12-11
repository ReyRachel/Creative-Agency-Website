import React from "react";
import Navbar from "./Navbar";
import Landing from "./Landing";
import Marquee from "./Marquee";
import About from "./About";
import Eyes from "./Eyes";
import Featured from "./Featured";
import Footer from "./Footer";
import { GlobeDemo } from "./Siliguri";
import { Testamonials } from "./Testamonials";
import Video from "./Video";

export default function Home() {
  return (
    <div className="w-fill min-h-screen text-white bg-zinc-900">
      <Navbar />
      <Landing />
      <Marquee />
      <About />
      <Eyes />

      <Featured />
      <Video />
      <Testamonials />
      <GlobeDemo />
      <Footer />
    </div>
  );
}
