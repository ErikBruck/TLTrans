import React, { useState } from "react";
import { ChevronLeft, ChevronRight, X, Camera } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext.jsx";
import { translations } from "../constants/translations.js";

// Import images
import img1 from "../assets/galerii/rekkapilt1.jpg";
import img2 from "../assets/galerii/rekkapilt2.jpg";
import img3 from "../assets/galerii/rekkapilt3.jpg";
import img4 from "../assets/galerii/rekkapilt4.jpg";
import img5 from "../assets/galerii/rekkapilt5.jpg";
import img6 from "../assets/galerii/rekkapilt6.jpg";
import img7 from "../assets/galerii/rekkapilt7.jpg";

const Galerii = () => {
  const { language } = useLanguage();
  const t = translations[language].galerii;

  const images = [img6, img2, img3, img4, img5, img1, img7];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const openModal = (index) => {
    setCurrentIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="bg-gray-50 text-gray-900 px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="text-center mb-10 animate-slideIn max-w-4xl mx-auto flex flex-col items-center">
        <Camera className="text-red-600 w-12 h-12 mb-3" />
        <h1 className="text-5xl lg:text-6xl font-bold mb-3 tracking-tight relative inline-block">
          {t.title}
          <span className="block w-16 h-1 bg-red-600 mx-auto mt-3"></span>
        </h1>
      </div>

      {/* Main Carousel */}
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <div className="relative w-full h-[400px] md:h-[600px] overflow-hidden rounded-lg shadow-lg border border-gray-200 bg-white cursor-pointer group">
          <img
            src={images[currentIndex]}
            alt={`${t.imageAlt} ${currentIndex + 1}`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            onClick={() => openModal(currentIndex)}
          />

          {/* Navigation buttons */}
          <button
            onClick={prevSlide}
            className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-700 p-3 rounded-full shadow-md transition-all duration-200 hover:scale-105"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-700 p-3 rounded-full shadow-md transition-all duration-200 hover:scale-105"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Image counter */}
          <div className="absolute top-4 right-4 bg-white/90 text-gray-700 px-3 py-1 rounded-full text-sm font-medium shadow">
            {currentIndex + 1} / {images.length}
          </div>
        </div>

        {/* Thumbnails */}
        <div className="mt-6 grid grid-cols-7 gap-3">
          {images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`${t.imageAlt} ${index + 1}`}
              className={`w-full h-32 md:h-40 object-cover cursor-pointer rounded-lg border-2 transition-all duration-200 hover:scale-105 ${
                currentIndex === index
                  ? "border-red-600 shadow-md"
                  : "border-gray-200 hover:border-gray-300"
              }`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            className="relative max-w-[90vw] max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[currentIndex]}
              alt={`${t.imageAlt} ${currentIndex + 1}`}
              className="w-auto max-w-full max-h-[90vh] h-auto object-contain rounded-lg"
            />

            {/* Close button */}
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 text-white p-2 bg-black/40 hover:bg-black/60 rounded-full transition-colors duration-200"
            >
              <X size={24} />
            </button>

            {/* Navigation */}
            <button
              onClick={prevSlide}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 text-white p-3 bg-black/40 hover:bg-black/60 rounded-full transition-colors duration-200"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-white p-3 bg-black/40 hover:bg-black/60 rounded-full transition-colors duration-200"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      )}

      {/* Animations */}
      <style>
        {`
          @keyframes slideIn {
            0% { opacity: 0; transform: translateY(30px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-slideIn {
            animation: slideIn 1s ease-out forwards;
          }
        `}
      </style>
    </div>
  );
};

export default Galerii;
