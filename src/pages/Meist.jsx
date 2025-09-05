import React from "react";
import { Info } from "lucide-react"; // Import Info icon
import truckImg from "../assets/galerii/rekkapilt1.jpg"; // Import the image
import { useLanguage } from "../contexts/LanguageContext.jsx";
import { translations } from "../constants/translations.js";

const Meist = () => {
  const { language } = useLanguage();
  const t = translations[language].meist;

  return (
    <div className="bg-gray-50 text-gray-900 flex flex-col items-center px-4 sm:px-6 pt-4 pb-4">
      {/* White content box */}
      <div className="bg-white p-6 w-full max-w-6xl shadow-lg rounded-lg">
        {/* Header Section */}
        <div className="text-center animate-slideIn max-w-4xl mx-auto -mt-4">
          {/* Icon Accent */}
          <div className="flex justify-center mb-1">
            <Info className="w-12 h-12 text-red-600" />
          </div>

          <h1 className="text-5xl lg:text-6xl font-bold mb-1 tracking-tight relative inline-block">
            {t.title}
            <span className="block w-16 h-1 bg-red-600 mx-auto mt-1"></span>
          </h1>

          <div className="text-lg lg:text-xl text-gray-700 leading-relaxed space-y-3 mt-3">
            {t.paragraphs.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>
        </div>

        {/* Image Section */}
        <div className="animate-fadeIn max-w-4xl mx-auto w-full mt-6">
          <div className="relative overflow-hidden rounded-lg">
            <img
              src={truckImg}
              alt="TL-Trans transport trucks"
              className="w-full h-64 lg:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>

          {/* Caption */}
          <p className="text-center text-sm text-gray-600 mt-3 italic">
            {t.caption}
          </p>
        </div>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes slideIn {
            0% { opacity: 0; transform: translateY(30px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes fadeIn {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-slideIn {
            animation: slideIn 1s ease-out forwards;
          }
          .animate-fadeIn {
            animation: fadeIn 1.2s ease-out 0.4s forwards;
            opacity: 0;
          }
        `}
      </style>
    </div>
  );
};

export default Meist;
