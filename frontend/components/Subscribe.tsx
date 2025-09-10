import React from "react";

const Subscribe = () => {
  return (
    <section className="max-w-500 px-5 md:px-10 lg:px-18 py-8 bg-white">
      <div className="h-max lg:h-[40vh] flex flex-col gap-7 mb-5 lg:mb-0 items-center justify-center">
        <h1 className="text-xl md:text-2xl font-extrabold text-center leading-tight">
          Never Miss a Blog!
        </h1>
        <p className="text-gray-500 text-sm text-center leading-tighter max-w-sm md:max-w-xl">
          Subscribe to our newsletter to get first handupdate and news...
        </p>
        <div className="relative pr-1.5 md:pr-2 flex items-center gap-0.5 mt-2 focus:border-[#5044E5] border border-gray-900 h-9.5 w-[90%] md:max-w-90 rounded-[4px] bg-white text-black">
          <input
            type="email"
            placeholder="joy@gmail.com"
            className="border-none outline-none focus-none h-full absolute left-1 w-30 max-w-30 md:w-40 md:max-w-40 lg:w-60 lg:max-w-60"
          />
          <button className="px-5 border border-[#5044E5] py-2 bg-[#5044E5] text-white text-sm rounded-[4px] absolute right-0">
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
};

export default Subscribe;
