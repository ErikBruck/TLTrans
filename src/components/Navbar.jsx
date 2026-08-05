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
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);

  const drawerRef = useRef();
  const languageDesktopRef = useRef();
  const languageMobileRef = useRef();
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
    const handleOutsideClick = (event) => {
      const insideDesktop = languageDesktopRef.current?.contains(event.target);
      const insideMobile = languageMobileRef.current?.contains(event.target);
      if (!insideDesktop && !insideMobile) setLanguageMenuOpen(false);
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") setLanguageMenuOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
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

            {/* Language selector */}
            <li className="relative ml-2 border-l border-white/10 pl-4" ref={languageDesktopRef}>
              <button
                type="button"
                onClick={() => setLanguageMenuOpen((open) => !open)}
                aria-label={`Selected language: ${languagesData.find((l) => l.code === language).alt}`}
                aria-haspopup="menu"
                aria-expanded={languageMenuOpen}
                className="flex items-center gap-2 py-1 text-xs uppercase tracking-wider text-white/65 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                <span className="h-5 w-7 overflow-hidden">
                  <img src={languagesData.find((l) => l.code === language).img} alt="" className="h-full w-full object-cover" />
                </span>
                <span>{language}</span>
                <span aria-hidden="true" className={`text-red-500 transition-transform duration-200 ${languageMenuOpen ? "rotate-180" : ""}`}>⌄</span>
              </button>
              {languageMenuOpen && (
                <div role="menu" aria-label="Choose language" className="absolute right-0 top-full z-50 mt-3 w-40 border-l-2 border-red-500/80 bg-black/95 py-1 shadow-2xl shadow-black/50 animate-slideDown">
                  {languagesData.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      role="menuitemradio"
                      aria-checked={language === l.code}
                      onClick={() => {
                        changeLanguage(l.code);
                        setLanguageMenuOpen(false);
                      }}
                      className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-500 ${
                        language === l.code ? "bg-white/10 text-red-400" : "text-white/60 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span className="h-4 w-6 overflow-hidden">
                        <img src={l.img} alt="" className="h-full w-full object-cover" />
                      </span>
                      <span className="flex-1">{l.alt}</span>
                      <span className="text-xs uppercase tracking-wider text-white/35">{l.code}</span>
                    </button>
                  ))}
                </div>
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

                {/* Mobile language selector */}
                <li className="relative mt-2 border-t border-white/10 pt-4" ref={languageMobileRef}>
                  <button
                    type="button"
                    onClick={() => setLanguageMenuOpen((open) => !open)}
                    aria-label={`Selected language: ${languagesData.find((l) => l.code === language).alt}`}
                    aria-haspopup="menu"
                    aria-expanded={languageMenuOpen}
                    className="mx-auto flex items-center gap-3 py-2 text-sm uppercase tracking-wider text-white/70 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                  >
                    <span className="h-5 w-7 overflow-hidden">
                      <img src={languagesData.find((l) => l.code === language).img} alt="" className="h-full w-full object-cover" />
                    </span>
                    <span>{languagesData.find((l) => l.code === language).alt}</span>
                    <span aria-hidden="true" className={`text-red-500 transition-transform duration-200 ${languageMenuOpen ? "rotate-180" : ""}`}>⌄</span>
                  </button>
                  {languageMenuOpen && (
                    <div role="menu" aria-label="Choose language" className="mx-auto mt-2 w-full max-w-xs border-l-2 border-red-500/80 bg-black/60 py-1">
                      {languagesData.map((l) => (
                        <button
                          key={l.code}
                          type="button"
                          role="menuitemradio"
                          aria-checked={language === l.code}
                          onClick={() => {
                            changeLanguage(l.code);
                            setLanguageMenuOpen(false);
                          }}
                          className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-500 ${
                            language === l.code ? "bg-white/10 text-red-400" : "text-white/60 hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          <span className="h-4 w-6 overflow-hidden">
                            <img src={l.img} alt="" className="h-full w-full object-cover" />
                          </span>
                          <span className="flex-1">{l.alt}</span>
                          <span className="text-xs uppercase tracking-wider text-white/35">{l.code}</span>
                        </button>
                      ))}
                    </div>
                  )}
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
