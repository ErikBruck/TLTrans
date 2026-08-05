import React, { useState, useRef, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.jpeg";
import { navItems as originalNavItems } from "../constants";
import { translations } from "../constants/translations.js";

// Flags
import eestilipp from "../assets/eestilipp.png";
import britilipp from "../assets/britilipp.png";
import soomelipp from "../assets/soomelipp.png";
import venelipp from "../assets/venelipp.jpeg";

import { useLanguage } from "../contexts/LanguageContext.jsx";

const languagesData = [
  { code: "et", img: eestilipp, alt: "Eesti" },
  { code: "en", img: britilipp, alt: "English" },
  { code: "fi", img: soomelipp, alt: "Finnish" },
  { code: "ru", img: venelipp, alt: "Russian" },
];

const Navbar = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dropdownRef = useRef();
  const drawerRef = useRef();
  const location = useLocation();
  const currentPath = location.pathname;

  const { language, changeLanguage } = useLanguage();

  const toggleNavbar = () => setMobileDrawerOpen(!mobileDrawerOpen);

  const handleDrawerClick = (e) => {
    if (drawerRef.current && e.target === drawerRef.current) {
      setMobileDrawerOpen(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navItems = translations[language].nav.map((label, idx) => ({
    label,
    href: originalNavItems[idx].href,
  }));

  const topbarItems = translations[language].topbar;

  return (
    <nav className="sticky top-0 z-50 antialiased">
      {/* Dark red top bar with scrolling text */}
      <div className="bg-black h-10 overflow-hidden flex items-center">
        <div className="whitespace-nowrap animate-scrollText text-white font-light text-sm">
          {topbarItems.concat(topbarItems).map((text, idx) => (
            <span key={idx} className="mr-16">
              {text}
            </span>
          ))}
        </div>
      </div>

      {/* Main navbar (slightly less tall) */}
      <div className="py-3 bg-black shadow-md font-montserrat">
        <div className="container px-0 mx-auto flex justify-between items-center text-base">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center flex-shrink-0 transform transition-transform duration-300 hover:scale-105 active:scale-95 hover:drop-shadow-lg"
          >
            <img className="h-10 sm:h-12 lg:h-16 w-auto mr-3 sm:mr-8" src={logo} alt="logo" />
          </Link>

          {/* Desktop nav */}
          <ul
            className="hidden lg:flex ml-12 items-center gap-7"
            aria-label="Page navigation"
          >
            {navItems.map((item, index) => {
              const isActive = currentPath === item.href;
              return (
                <li key={index}>
                  <Link
                    to={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex min-h-10 items-center px-0.5 text-lg font-normal italic antialiased tracking-wide transition-colors duration-200 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-4 focus-visible:ring-offset-black ${
                      isActive
                        ? "bg-gradient-to-r from-red-700 to-red-500 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(220,38,38,0.35)]"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}

            {/* Language dropdown */}
            <li className="relative flex items-center w-7" ref={dropdownRef}>
              {!dropdownOpen ? (
                <button
                  onClick={() => setDropdownOpen(true)}
                  className="flex items-center focus:outline-none w-full"
                >
                  <div className="w-7 h-5 overflow-hidden transform transition-transform duration-200 hover:scale-110">
                    <img
                      src={languagesData.find((l) => l.code === language).img}
                      alt={languagesData.find((l) => l.code === language).alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </button>
              ) : (
                <ul
                  className="absolute left-1/2 -translate-x-1/2 mt-2 flex flex-col items-center py-1 z-50 origin-top animate-slideDown"
                  style={{ width: "28px" }}
                >
                  {languagesData.map((l) => (
                    <li
                      key={l.code}
                      className="w-7 h-5 overflow-hidden cursor-pointer mb-1 transform transition-transform duration-200 hover:scale-110 last:mb-0"
                      onClick={() => {
                        changeLanguage(l.code);
                        setDropdownOpen(false);
                      }}
                    >
                      <img src={l.img} alt={l.alt} className="w-full h-full object-cover" />
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </ul>

          {/* Mobile hamburger */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={toggleNavbar}
              aria-label={mobileDrawerOpen ? "Close page navigation" : "Open page navigation"}
              aria-expanded={mobileDrawerOpen}
              aria-controls="mobile-page-navigation"
              className="text-white p-2 rounded-md shadow-md hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 transition-colors duration-200"
            >
              {mobileDrawerOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile drawer */}
          {mobileDrawerOpen && (
            <div
              ref={drawerRef}
              onClick={handleDrawerClick}
              className="fixed inset-0 z-40 bg-black/80 flex flex-col items-center justify-center lg:hidden"
            >
              <ul
                id="mobile-page-navigation"
                className="mx-6 w-full max-w-sm space-y-3 bg-black/65 py-2 text-left backdrop-blur-md"
                aria-label="Page navigation"
              >
                {navItems.map((item, index) => {
                  const isActive = currentPath === item.href;
                  return (
                    <li key={index}>
                      <Link
                        to={item.href}
                        onClick={() => setMobileDrawerOpen(false)}
                        aria-current={isActive ? "page" : undefined}
                        className={`relative flex min-h-10 w-full items-center px-2 text-2xl font-normal italic antialiased transition-colors duration-200 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                          isActive
                            ? "bg-gradient-to-r from-red-700 to-red-500 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(220,38,38,0.35)]"
                            : "text-white/60 hover:text-white"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}

                {/* Mobile flags */}
                <li className="flex space-x-2 justify-center border-t border-white/10 py-4">
                  {languagesData.map((l) => (
                    <div
                      key={l.code}
                      className={`w-7 h-5 overflow-hidden cursor-pointer transform transition-transform duration-200 hover:scale-110 ${
                        language === l.code ? "ring-2 ring-red-500" : ""
                      }`}
                      onClick={() => changeLanguage(l.code)}
                    >
                      <img src={l.img} alt={l.alt} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Animations */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500&display=swap');

          @keyframes slideDown {
            0% { transform: scaleY(0); opacity: 0; }
            100% { transform: scaleY(1); opacity: 1; }
          }
          .animate-slideDown {
            animation: slideDown 0.25s ease-out forwards;
            transform-origin: top;
          }

          @keyframes scrollText {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-scrollText {
            animation: scrollText 36s linear infinite; /* 20% slower */
          }
        `}
      </style>
    </nav>
  );
};

export default Navbar;
