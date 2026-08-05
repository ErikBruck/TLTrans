import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext.jsx";
import { translations } from "../constants/translations.js";

// Import images
import img1 from "../assets/galerii/rekkapilt1.jpg";
import img2 from "../assets/galerii/rekkapilt2.jpeg";
import img3 from "../assets/galerii/rekkapilt4.jpg";
import img4 from "../assets/galerii/rekkapilt6.jpg";
import img5 from "../assets/galerii/rekkapilt7.jpg";
import img6 from "../assets/galerii/rekkapilt10.jpeg";
import img7 from "../assets/galerii/rekkapilt11.jpeg";
import img8 from "../assets/galerii/rekkapilt12.jpg";


const Galerii = () => {
  const { language } = useLanguage();
  const t = translations[language].galerii;

  const images = [img2, img4, img3, img6, img5, img1, img7, img8];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const thumbnailRefs = useRef([]);

  const prevSlide = () => {
    setCurrentIndex(prev => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex(prev => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const openModal = index => {
    setCurrentIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  useEffect(() => {
    const handleKeyDown = event => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setCurrentIndex(prev => (prev === 0 ? images.length - 1 : prev - 1));
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        setCurrentIndex(prev => (prev === images.length - 1 ? 0 : prev + 1));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    thumbnailRefs.current[currentIndex]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "nearest",
    });
  }, [currentIndex]);

  return (
    <div className="bg-gray-50 text-gray-900 px-4 sm:px-6 pb-2"> {/* minimal bottom padding */}
      
      {/* Main Carousel */}
      <div className="max-w-6xl mx-auto flex flex-col items-center -mt-2"> {/* moved carousel slightly up */}
        <div className="relative w-full h-[400px] md:h-[600px] overflow-hidden rounded-lg shadow-lg border border-gray-200 bg-white cursor-pointer group">
          <img
            src={images[currentIndex]}
            alt={`${t.alt} ${currentIndex + 1}`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            onClick={() => openModal(currentIndex)}
          />

          {/* Navigation buttons */}
          <button
            onClick={prevSlide}
            className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-700 p-2 rounded-full shadow-md transition-all duration-200 hover:scale-105"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-700 p-2 rounded-full shadow-md transition-all duration-200 hover:scale-105"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Image counter */}
          <div className="absolute top-2 right-2 bg-white/90 text-gray-700 px-2 py-0.5 rounded-full text-xs font-medium shadow">
            {currentIndex + 1} / {images.length}
          </div>
        </div>

        {/* Thumbnails */}
        <div className="mt-2 flex w-full snap-x snap-mandatory gap-2 overflow-x-auto pb-1 [scrollbar-width:thin] [scrollbar-color:rgb(220_38_38)_transparent]">
          {images.map((image, index) => (
            <button
              key={index}
              ref={element => { thumbnailRefs.current[index] = element; }}
              type="button"
              aria-label={`Show ${t.alt} ${index + 1}`}
              aria-current={currentIndex === index ? "true" : undefined}
              className={`h-20 w-[calc((100%-1.5rem)/4)] shrink-0 snap-start overflow-hidden rounded-lg border-2 transition-all duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 sm:w-[calc((100%-3.5rem)/8)] md:h-28 ${
                currentIndex === index
                  ? "border-red-600 shadow-md"
                  : "border-gray-200 hover:border-gray-300"
              }`}
              onClick={() => setCurrentIndex(index)}
            >
              <img
                src={image}
                alt={`${t.alt} ${index + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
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
            onClick={e => e.stopPropagation()}
          >
            <img
              src={images[currentIndex]}
              alt={`${t.alt} ${currentIndex + 1}`}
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
