import { useState } from "react";
import { Menu, X } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.jpeg";
import { navItems } from "../constants";

const Navbar = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const toggleNavbar = () => setMobileDrawerOpen(!mobileDrawerOpen);

  return (
    <nav className="sticky top-0 z-50 py-5 bg-black shadow-md">
      <div className="container px-0 mx-auto flex justify-between items-center text-base">
        
        <Link
          to="/"
          className="flex items-center flex-shrink-0 transform transition-transform duration-300 hover:scale-105 active:scale-95 hover:drop-shadow-lg"
        >
          <img className="h-16 w-auto mr-8" src={logo} alt="logo" />
        </Link>

        
        <ul className="hidden lg:flex ml-14 space-x-12">
          {navItems.map((item, index) =>
            typeof item.label === "string" ? (
              <li key={index}>
                <Link
                  to={item.href}
                  className="inline-block text-white text-lg font-light italic transform transition duration-200 hover:scale-105 active:scale-95 hover:text-red-700"
                >
                  {item.label}
                </Link>
              </li>
            ) : (
              <li key={index}>{item.label}</li>
            )
          )}
        </ul>

       
        <div className="lg:hidden flex items-center">
          <button onClick={toggleNavbar} className="text-white">
            {mobileDrawerOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center lg:hidden">
            <ul className="space-y-6 text-center">
              {navItems.map((item, index) =>
                typeof item.label === "string" ? (
                  <li key={index}>
                    <Link
                      to={item.href}
                      className="inline-block text-white text-2xl font-light italic transform transition duration-200 hover:scale-105 active:scale-95 hover:text-red-700"
                      onClick={() => setMobileDrawerOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ) : (
                  <li key={index}>{item.label}</li>
                )
              )}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
