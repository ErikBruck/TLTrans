import React from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import backgroundVideo from "../assets/background.mp4";
import { useLanguage } from "../contexts/LanguageContext.jsx";
import { translations } from "../constants/translations.js";

const Home = () => {
  const { language } = useLanguage();
  const t = translations[language].home;

  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={backgroundVideo}
        autoPlay
        muted
        loop
        playsInline
        style={{ width: "100vw", height: "100vh" }}
      />

      <div className="absolute inset-0 flex flex-col justify-between z-10">
        <div className="flex-1 flex items-center px-4 sm:px-6 md:px-12 lg:px-24">
          <div className="max-w-4xl text-center lg:text-left">
            <h1
              className="text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-extralight mb-4 sm:mb-6 leading-snug tracking-tight text-white fade-slide-in"
              style={{ textShadow: "0 2px 12px rgba(0,0,0,0.55)" }}
            >
              {t.titlePart1}{" "}
              <span
                className="font-light italic"
                style={{
                  color: "#ca2020ff",
                  textShadow: "0 1px 4px rgba(0,0,0,0.4)",
                }}
              >
                {t.titlePart2}
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 mb-8 sm:mb-12 font-light leading-relaxed max-w-2xl fade-slide-in delay-200 tracking-wide">
              {t.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center lg:justify-start">
              <div className="fade-slide-in delay-400">
                <Link
                  to="/hinnaparing"
                  className="btn-animate inline-flex items-center justify-center bg-gradient-to-r from-red-700 to-red-500 hover:from-red-800 hover:to-red-600 text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-light tracking-wide rounded-md"
                >
                  {t.ctaQuote}
                </Link>
              </div>

           <div className="fade-slide-in delay-600">
  <Link
    to="/teenused"
    className="btn-animate inline-flex items-center text-white/85 border border-white/20 hover:border-white/40 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-light tracking-wide rounded-md"
  >
    {t.ctaServices}
  </Link>
</div>

            </div>
          </div>
        </div>

        <Footer />
      </div>

      <style>
        {`
          @keyframes fadeSlideIn {
            0% { opacity: 0; transform: translateX(-50px); }
            100% { opacity: 1; transform: translateX(0); }
          }
          .fade-slide-in { animation: fadeSlideIn 1s ease-out forwards; }
          .fade-slide-in.delay-200 { animation-delay: 0.2s; }
          .fade-slide-in.delay-400 { animation-delay: 0.4s; }
          .fade-slide-in.delay-600 { animation-delay: 0.6s; }

          @keyframes buttonBounce {
            0%   { transform: scale(1); }
            40%  { transform: scale(1.1); }
            60%  { transform: scale(1.08); }
            80%  { transform: scale(1.1); }
            100% { transform: scale(1.1); }
          }
          .btn-animate { transition: transform 0.2s ease; }
          .btn-animate:hover { animation: buttonBounce 0.3s ease forwards; }
        `}
      </style>
    </div>
  );
};

export default Home;
