"use client";
import React from "react";

const AboutSection = ({data}) => {
  return (
    <section className="max-w-screen-xl mx-auto flex flex-col lg:flex-row items-center py-36 gap-12 mt-10 lg:mt-24 px-4">
      {/* Left side */}
      <figure className="relative flex-1 w-full max-w-md">
        <div className="relative w-full">
          {/* Replace canvas with image */}
          <div className="pt-[108%]" />
          <img
            src="images/about-bg.png" // replace with your screenshot
            alt="About background"
            className="absolute top-0 left-0 w-full h-full object-cover"
          />
        </div>
      </figure>

      {/* Right side */}
      <div className="flex flex-col items-start w-full lg:max-w-2xl mt-10 lg:mt-0">
        <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight">
          <span className="block">{data.title}</span>
          
        </h3>

        <div className="mt-6 text-white space-y-4">
          <p>
       {data.description}
          </p>
          <p>
            At <span className="text-[#c7e410]">UNIGST.COM</span>, {data.subDesc}
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
