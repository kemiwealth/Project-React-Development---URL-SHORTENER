import React from "react";

const Hero: React.FC = () => {
  return (
    <section className="flex flex-col-reverse md:flex-row items-center justify-between p-6 md:p-16">
      
      <div className="text-center md:text-left md:w-1/2">
        <h1 className="text-4xl md:text-6xl font-bold text-very-dark-blue leading-tight">
          More than just shorter links
        </h1>
        <h5 className="mt-6 text-lg text-gray-700">
          Build your brand’s recognition and get detailed
          <br />
          insights on how your links are performing.
        </h5>
        <button className="mt-8 bg-cyan-500 hover:bg-cyan-600 text-white font-bold px-6 py-3 rounded-full">
          Get Started
        </button>
      </div>

    
      <div className="md:w-1/2">
        <img src="/illustration-working.svg" alt="Illustration" />
      </div>
    </section>
  );
};

export default Hero;
