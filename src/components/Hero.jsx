import React from "react";
import { Link, useNavigate, useNavigation } from "react-router-dom";
import { ChevronDown } from 'lucide-react';

function Hero() {
  const navigate = useNavigate();
  return (
    <div className="w-full overflow-hidden h-screen flex items-center justify-center flex-col">
      <video
        src="/videos/hero.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full absolute top-0 left-0 object-cover -z-10 brightness-50"
      ></video>

      <div className="z-10 flex flex-col items-center justify-center gap-4">
        <h1 className="text-3xl md:text-5xl font-bold text-primary">
          Welcome to Media Saray
        </h1>
        <p className="text-text-200 text-xl md:text-2xl font-medium">
          Taste of Fanciness
        </p>
      </div>
      <div className="mt-10 flex gap-4">
        <button onClick={() => navigate("/categories")} className="relative uppercase border-2 border-primary text-[#FFFFFF] w-40 md:w-48 h-12 rounded-md text-lg overflow-hidden group">
          <span className="absolute top-0 left-[-100%] w-full h-full bg-primary transition-all duration-300 group-hover:left-0"></span>
          <span className="relative z-10">Our Menu</span>
        </button>
        <Link to={"https://maps.app.goo.gl/3cuvyw3kRHoyZ4Yu9"} target="_blank" className="relative uppercase bg-bg text-primary w-40 md:w-48 h-12 rounded-md text-lg flex items-center justify-center">
          <span className="relative z-10">Visit us</span>
        </Link>
      </div>

      <a href={"#services"} className="absolute bottom-8 border-2 border-primary rounded-full flex items-center justify-center p-2">
      <ChevronDown  size={40} color="#CDA45E"/>
      </a>
    </div>
  );
}

export default Hero;
