import React from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import backgroundVideo from "../assets/background.mp4"; // import video
import { useLanguage } from "../contexts/LanguageContext.jsx";
import { translations } from "../constants/translations.js";

const Home = () => {
  const { language } = useLanguage();
  const t = translations[language].home;

  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover min-w-full min-h-full"
        src={backgroundVideo}
        autoPlay
        muted
        loop
        playsInline
        style={{ width: '100vw', height: '100vh', objectFit: 'cover' }}
      />

      <div className="absolute inset-0 flex flex-col justify-between z-10">
        <div className="flex-1 flex items-center px-16 lg:px-24">
          <div className="max-w-4xl text-center lg:text-left">
            <h1
              className="text-6xl lg:text-8xl font-thin mb-6 leading-tight tracking-tight text-white animate-slideIn"
              style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}
            >
              {t.titlePart1}{" "}
              <span
                className="font-light italic"
                style={{ color: '#ca2020ff', textShadow: '0 1px 3px rgba(0,0,0,0.4)' }}
              >
                {t.titlePart2}
              </span>
            </h1>

            <p className="text-xl lg:text-2xl text-white/90 mb-12 font-light leading-relaxed max-w-2xl animate-slideIn delay-200">
              {t.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
              <Link
                to="/hinnaparing"
                className="inline-flex items-center justify-center bg-red-600 hover:bg-red-800 text-white px-8 py-4 text-lg font-light tracking-wide transition-all duration-500 transform hover:scale-105 animate-slideIn delay-400"
              >
                {t.ctaQuote}
              </Link>

              <Link
                to="/teenused"
                className="inline-flex items-center text-white/80 border border-white/20 hover:border-white/40 hover:bg-white/5 px-8 py-4 text-lg font-light tracking-wide transition-all duration-500 transform hover:scale-105 backdrop-blur-sm animate-slideIn delay-600"
              >
                {t.ctaServices}
              </Link>
            </div>
          </div>
        </div>

        <Footer />
      </div>

      <style>
        {`
          @keyframes slideIn {
            0% { opacity: 0; transform: translateX(-50px); }
            100% { opacity: 1; transform: translateX(0); }
          }

          .animate-slideIn {
            animation: slideIn 1s ease-out forwards;
          }
          .animate-slideIn.delay-200 { animation-delay: 0.2s; }
          .animate-slideIn.delay-400 { animation-delay: 0.4s; }
          .animate-slideIn.delay-600 { animation-delay: 0.6s; }
        `}
      </style>
    </div>
  );
};

export default Home;
