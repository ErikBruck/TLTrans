import React from "react";
import { Truck, Package, Warehouse, Layers, ArrowDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Teenused = () => {
  const navigate = useNavigate();

  const services = [
    {
      icon: <Truck className="text-red-600 w-10 h-10" />,
      title: "Eestisisesed veod",
      description:
        "Paindlikud ja turvalised kaubaveo lahendused kogu Eestis.",
    },
    {
      icon: <Package className="text-red-600 w-10 h-10" />,
      title: "Rahvusvaheline kaubavedu",
      description:
        "Usaldusväärne rahvusvaheline kaubavedu, keskendudes Eesti–Soome–Eesti liinile.",
    },
    {
      icon: <Warehouse className="text-red-600 w-10 h-10" />,
      title: "Tent-, platvorm- ja erivedu",
      description:
        "Kohandatud veod vastavalt teie kauba suurusele ja vajadustele.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col items-center px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="text-center mb-12 animate-slideIn">
        {/* Layers Icon Accent */}
        <div className="flex justify-center mb-4">
          <Layers className="w-12 h-12 text-red-600" />
        </div>

        <h1 className="text-5xl lg:text-6xl font-bold mb-4 tracking-tight text-gray-900 relative inline-block">
          Teenused
          <span className="block w-16 h-1 bg-red-600 mx-auto mt-3"></span>
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
          Kiire, turvaline ja paindlik kaubavedu.
        </p>
      </div>

      {/* Services (cards) */}
      <div className="grid gap-8 w-full max-w-7xl md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white border-t-4 border-red-600 shadow-sm p-8 aspect-square flex flex-col items-center justify-center text-center transition-shadow duration-300 hover:shadow-md"
          >
            <div className="mb-4 flex items-center justify-center w-14 h-14 bg-gray-100">
              {service.icon}
            </div>
            <h2 className="font-bold text-lg sm:text-xl mb-2 text-gray-900">
              {service.title}
            </h2>
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
              {service.description}
            </p>
          </div>
        ))}
      </div>

      {/* Blinking arrow */}
      <div className="flex flex-col items-center mt-12 mb-8 animate-bounce-subtle">
        <ArrowDown className="text-red-600 w-8 h-8 animate-pulse" />
      </div>

      {/* CTA Button */}
      <div className="text-center animate-slideIn mt-4">
        <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-gray-900">
          Vajad personaliseeritud lahendust?
        </h3>
        <button
          onClick={() => navigate("/hinnaparing")}
          className="bg-red-600 hover:bg-red-500 text-white px-8 py-4 font-semibold text-lg transition-all duration-300"
        >
          Küsi hinnapakkumist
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
        `}
      </style>
    </div>
  );
};

export default Teenused;
