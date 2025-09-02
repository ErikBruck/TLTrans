import React, { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const Galerii = () => {
  const images = [
    "/rekkapilt1.jpg",
    "/rekkapilt2.jpg",
    "/rekkapilt3.jpg",
    "/rekkapilt4.jpg",
    "/rekkapilt5.jpg",
    "/rekkapilt6.jpg",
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
    <div className="min-h-screen bg-gray-100 text-gray-900 relative overflow-hidden">
      <div className="relative z-10 flex flex-col items-center justify-center px-6 py-16">

        
        <div className="relative w-full max-w-6xl">
          <div className="relative h-[600px] md:h-[700px] overflow-hidden shadow-lg border border-gray-300 bg-gray-50 cursor-pointer">
            <img
              src={images[currentIndex]}
              alt={`Truck ${currentIndex + 1}`}
              className="w-full h-full object-cover transition-transform duration-500 scale-100 hover:scale-105"
              onClick={() => openModal(currentIndex)}
            />

           
            <button
              onClick={prevSlide}
              className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-gray-800/80 hover:bg-gray-800/100 text-white p-3 shadow-md transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-gray-800/80 hover:bg-gray-800/100 text-white p-3 shadow-md transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Dots */}
            <div className="absolute bottom-4 w-full flex justify-center space-x-3">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 cursor-pointer transition-all duration-300 ${
                    currentIndex === index
                      ? "bg-red-600 w-6"
                      : "bg-gray-400 w-2"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                ></button>
              ))}
            </div>
          </div>

         
          <div className="mt-4 flex justify-center space-x-2">
            {images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Thumbnail ${index + 1}`}
                className={`w-16 h-16 object-cover cursor-pointer border transition-transform duration-300 ${
                  currentIndex === index
                    ? "border-red-600 scale-110"
                    : "border-gray-300"
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>

      
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            className="relative max-w-6xl w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[currentIndex]}
              alt={`Truck ${currentIndex + 1}`}
              className="max-h-full object-contain"
            />
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-white p-2 bg-black/50 rounded-full hover:bg-black/70 transition"
            >
              <X size={24} />
            </button>

            
            <button
              onClick={prevSlide}
              className="absolute left-4 text-white p-3 bg-black/50 rounded-full hover:bg-black/70 transition"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 text-white p-3 bg-black/50 rounded-full hover:bg-black/70 transition"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Galerii;
