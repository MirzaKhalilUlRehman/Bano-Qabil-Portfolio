import React from "react";

const HeroSection = () => {
  return (
    <section className="mt-8 flex items-center justify-center md:mt-24 md:justify-between  ">
      <div className="w-50%">
        <span className="text-blue-400 text-xl">Welcome to my site</span>
        <h1 className="text-4xl md:text-7xl mt-8 text-blue-500">
          Hi, I'm John Deo, a <br /> UI UX {""}
          <span className="text-blue-600">Designer</span>.
        </h1>
      <span className="flex md:w-{35rem} mt-8 text-gray-600 w-1/2 ">
        {" "}
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis,
        delectus. Lorem, ipsum dolor sit amet consectetur adipisicing elit.
        Corporis aliquam provident amet libero dolorem modi deleniti
        reprehenderit explicabo facilis! Repellat!
      </span>
      <div className="flex items-center gap-4 mt-8 ">
        <button className=" cursor-pointer bg-blue-500 text-white py-2 px-6 text-xl rounded-md hover:bg-blue-600 ">Hire Me</button>
        <button className=" cursor-pointer bg-blue-500 text-white py-2 px-6 text-xl rounded-md hover:bg-blue-600 ">View Resume</button>
      </div>
      </div>
      <div className="flex justify-center items-center ">
        <img src="/assets/hero-image.png" alt="" className="w-[45rem] mt-16" />
      </div>
    </section>
  );
};

export default HeroSection;
