import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react"; // مكتبة أيقونات

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full drop-shadow-md bg-bg-200 px-6 py-2 flex justify-center items-center sticky top-0 z-10">
      

      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="lg:hidden text-text"
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      <nav className="hidden lg:flex gap-4 flex items-center gap-14">
        <Link className="text-lg md:text-2xl text-text hover:scale-110 duration-300" to="/">Home</Link>
        <Link className="text-lg md:text-2xl text-text hover:scale-110 duration-300" to="/services">Services</Link>
        <img src="/header.png" alt="" className="w-[140px] md:w-[200px]" />
        <Link className="text-lg md:text-2xl text-text hover:scale-110 duration-300" to="/gallery">Gallery</Link>
        <Link className="text-lg md:text-2xl text-text hover:scale-110 duration-300" to="/contact">Contact</Link>
      </nav>

      {isOpen && (
        <nav className="absolute top-full left-0 w-full bg-bg-200 shadow-md lg:hidden">
          <Link className="block text-center py-3 text-text hover:bg-bg-100 duration-300" to="/">Home</Link>
          <Link className="block text-center py-3 text-text hover:bg-bg-100 duration-300" to="/services">Services</Link>
          <Link className="block text-center py-3 text-text hover:bg-bg-100 duration-300" to="/gallery">Gallery</Link>
          <Link className="block text-center py-3 text-text hover:bg-bg-100 duration-300" to="/gallery">Contact</Link>
          <Link className="block text-center py-3 text-text hover:bg-bg-100 duration-300" to="/menu">Menu</Link>
        </nav>
      )}
    </header>
  );
}

export default Header;
