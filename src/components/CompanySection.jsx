"use client";
import React from "react";

const HeroWithBackground = ({data}) => {
 
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative w-full bg-white mt-0 sm:mt-[30px]">

        {/* Centered text */}
        <div
          className="w-full flex flex-col gap-y-5 items-center
                  pt-20 text-center px-4 sm:px-6 lg:px-8 relative z-10"
        >
          <h1 className="text-3xl max-w-5xl sm:text-4xl md:text-4xl lg:text-5xl font-extrabold leading-tight">
           {data.title}
            <br />
            {data.subTitle}
          </h1>
          <p className="text-base sm:text-lg md:text-[1rem] max-w-2xl text-black mb-0 md:mb-[40px]">
            {data.description}
          </p>
        </div>
      </section>
      {/* ---------- GRID ---------- */}
      <section className="relative w-full bg-white">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-black text-black bg-white">
            {data.items.map((item, index) => (
              <div
                key={index}
                className={`relative py-10 md:py-12 px-6 md:px-12 flex flex-col items-start ${
                  index < data.items.length - 1
                    ? "border-b md:border-b-0 lg:border-r border-black"
                    : ""
                }`}
              >
                <div className="text-sm uppercase font-semibold text-red-800">
                  {item.title}
                </div>
                <p className="mt-4 text-gray-700 max-w-xs">{item.text}</p>

                {index < data.items.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 bg-white p-2">
                    <svg
                      viewBox="0 0 45 26"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-12 h-6 text-black"
                      fill="currentColor"
                    >
                      <path d="M26.7464 25.6228V16.849H44.7329C44.7329 12.0027 40.8048 8.0752 35.9579 8.0752H26.7406C21.8937 8.0752 17.9656 12.0027 17.9656 16.849C17.9656 21.6953 21.8937 25.6228 26.7406 25.6228H26.7464Z" />
                      <path d="M18.7502 0.211169V8.98498H0.763672C0.763672 13.8312 4.69177 17.7588 9.53872 17.7588H18.756C23.6029 17.7588 27.531 13.8312 27.531 8.98498C27.531 4.13871 23.6029 0.211169 18.756 0.211169H18.7502Z" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroWithBackground;
