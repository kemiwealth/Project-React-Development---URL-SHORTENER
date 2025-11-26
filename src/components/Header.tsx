import React from "react";

const Header: React.FC = () => {
  return (
    <nav className="flex justify-between items-center p-6">
    
      <div className="flex items-center gap-16">
        <img src="logo.svg" alt="Logo" className="h-8" />
        <ul className="hidden md:flex gap-8 text-gray-500 font-semibold">
          <li><a href="#">Features</a></li>
          <li><a href="#">Pricing</a></li>
          <li><a href="#">Resources</a></li>
        </ul>
      </div>

    
      <div className="hidden md:flex gap-6 items-center">
        <a href="#" className="text-gray-500 font-semibold">Login</a>
        <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold px-4 py-2 rounded-full">
          Sign Up
        </button>
      </div>

      
      <div className="md:hidden flex flex-col gap-1 cursor-pointer">
        <span className="block w-6 h-0.5 bg-gray-500"></span>
        <span className="block w-6 h-0.5 bg-gray-500"></span>
        <span className="block w-6 h-0.5 bg-gray-500"></span>
      </div>
    </nav>
  );
};

export default Header;
