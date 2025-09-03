import React, { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const Galerii = () => {
  const images = [
    "/rekkapilt6.jpg",
    "/rekkapilt2.jpg",
    "/rekkapilt3.jpg",
    "/rekkapilt4.jpg",
    "/rekkapilt5.jpg",
    "/rekkapilt1.jpg",
    "/rekkapilt7.jpg",
  ];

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
      {/* Header Section */}
      <div className="text-center mb-10 animate-slideIn max-w-4xl mx-auto">
        <h1 className="text-5xl lg:text-6xl font-bold mb-3 tracking-tight relative inline-block">
          Galerii
          <span className="block w-16 h-1 bg-red-600 mx-auto mt-3"></span>
        </h1>
      </div>

      {/* Gallery Carousel */}
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Main Image */}
        <div className="relative w-full h-[300px] sm:h-[400px] md:h-[600px] overflow-hidden rounded-lg shadow-lg border border-gray-200 bg-white cursor-pointer group">
          <img
            src={images[currentIndex]}
            alt={`Truck ${currentIndex + 1}`}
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

          {/* Dots */}
          <div className="absolute bottom-6 w-full flex justify-center space-x-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2.5 rounded-full cursor-pointer transition-all duration-300 ${
                  currentIndex === index
                    ? "bg-red-600 w-8"
                    : "bg-white/70 hover:bg-white/90 w-2.5"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              ></button>
            ))}
          </div>

          {/* Image counter */}
          <div className="absolute top-4 right-4 bg-white/90 text-gray-700 px-3 py-1 rounded-full text-sm font-medium shadow">
            {currentIndex + 1} / {images.length}
          </div>
        </div>

        {/* Thumbnails */}
        <div className="mt-6 flex justify-center space-x-3 overflow-x-auto pb-2">
          {images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Thumbnail ${index + 1}`}
              className={`w-16 h-16 sm:w-20 sm:h-20 object-cover cursor-pointer rounded-lg border-2 transition-all duration-200 hover:scale-105 ${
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
              alt={`Truck ${currentIndex + 1}`}
              className="w-full h-full object-contain rounded-lg"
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
