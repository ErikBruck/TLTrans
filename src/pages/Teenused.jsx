import React from "react";
import { Truck, Package, Warehouse, Layers, ArrowDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext.jsx";
import { translations } from "../constants/translations.js";

const Teenused = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const t = translations[language].teenused;

  return (
    <div className="w-full bg-gray-50 text-gray-900 flex flex-col items-center px-4 sm:px-6 pt-4 pb-2">
      {/* Header */}
      <div className="text-center mb-8 animate-slideIn">
        <div className="flex justify-center mb-2">
          <Layers className="w-12 h-12 text-red-600" />
        </div>

        <h1 className="text-5xl lg:text-6xl font-bold mb-2 tracking-tight text-gray-900 relative inline-block">
          {t.title}
          <span className="block w-16 h-1 bg-red-600 mx-auto mt-2"></span>
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
          {t.subtitle}
        </p>
      </div>

      {/* Service cards */}
      <div className="grid gap-6 w-full max-w-7xl md:grid-cols-2 lg:grid-cols-3">
        {t.cards.map((service, index) => {
          const IconMap = [Truck, Package, Warehouse];
          const IconComponent = IconMap[index] || Truck;

          return (
            <div
              key={index}
              className="bg-white border-t-4 border-red-600 shadow-sm p-6 aspect-square flex flex-col items-center justify-center text-center transition-shadow duration-300 hover:shadow-md"
            >
              <div className="mb-3 flex items-center justify-center w-14 h-14 bg-gray-100">
                <IconComponent className="text-red-600 w-10 h-10" />
              </div>
              <h2 className="font-bold text-lg sm:text-xl mb-1 text-gray-900">
                {service.title}
              </h2>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                {service.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Blinking arrow */}
      <div className="flex flex-col items-center mt-4 mb-1 animate-bounce-subtle">
        <ArrowDown className="text-red-600 w-8 h-8 animate-pulse" />
      </div>

      {/* CTA Button */}
      <div className="text-center animate-slideIn mt-1 mb-2">
        <h3 className="text-xl sm:text-2xl font-semibold mb-2 text-gray-900">
          {t.ctaTitle}
        </h3>
        <button
          onClick={() => navigate("/hinnaparing")}
          className="btn-animate bg-red-600 hover:bg-red-500 text-white px-8 py-3 font-semibold text-lg rounded-lg"
        >
          {t.ctaButton}
        </button>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes slideIn {
            0% { opacity: 0; transform: translateY(30px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-slideIn {
            animation: slideIn 1s ease-out forwards;
            will-change: transform, opacity;
          }

          @keyframes bounce-subtle {
            0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
            40% { transform: translateY(-10px); }
            60% { transform: translateY(-5px); }
          }
          .animate-bounce-subtle {
            animation: bounce-subtle 2s infinite;
          }

          /* Pop bounce like Home page */
          @keyframes buttonBounce {
            0%   { transform: scale(1); }
            40%  { transform: scale(1.12); }
            60%  { transform: scale(1.08); }
            80%  { transform: scale(1.1); }
            100% { transform: scale(1.1); }
          }

          .btn-animate {
            transition: transform 0.2s ease;
          }

          .btn-animate:hover {
            animation: buttonBounce 0.3s ease forwards;
          }
        `}
      </style>
    </div>
  );
};

export default Teenused;
