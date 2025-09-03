import React from "react";
import { Truck, Package, Warehouse, ArrowDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Teenused = () => {
  const navigate = useNavigate();

  const services = [
    {
      icon: <Truck className="text-red-500 w-8 h-8" />,
      title: "Eestisisesed veod",
      description: "Paindlikud ja turvalised kohaliku kaubaveo lahendused kogu Eestis.",
      gradient: "from-red-100/50 to-red-200/20",
    },
    {
      icon: <Package className="text-blue-500 w-8 h-8" />,
      title: "Rahvusvaheline kaubavedu",
      description: "Usaldusväärne rahvusvaheline kaubavedu, keskendudes Eesti–Soome–Eesti liinile.",
      gradient: "from-blue-100/50 to-blue-200/20",
    },
    {
      icon: <Warehouse className="text-emerald-500 w-8 h-8" />,
      title: "Tent-, platvorm- ja erivedu",
      description: "Kohandatud veod vastavalt teie kauba suurusele ja vajadustele.",
      gradient: "from-emerald-100/50 to-emerald-200/20",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col items-center px-4 sm:px-6 py-8 sm:py-12">
      {/* Header */}
      <div className="text-center mb-10 animate-slideIn">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-gray-900">
          Teenused
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
          Kiire, turvaline ja paindlik kaubavedu.
        </p>
      </div>

      {/* Services */}
      <div className="grid gap-6 w-full max-w-7xl md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <div
            key={index}
            className={`bg-gradient-to-br ${service.gradient} border border-gray-200 rounded-md p-6 flex flex-col items-center text-center`}
          >
            <div className="mb-4 flex items-center justify-center w-12 h-12 bg-gray-100 rounded-full">
              {service.icon}
            </div>
            <h2 className="font-bold text-lg sm:text-xl mb-2 text-gray-900">{service.title}</h2>
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">{service.description}</p>
          </div>
        ))}
      </div>

      {/* Blinking arrow */}
      <div className="flex flex-col items-center mt-8 mb-6 animate-bounce-subtle">
        <ArrowDown className="text-red-500 w-8 h-8 animate-pulse" />
      </div>

      {/* CTA Button */}
      <div className="text-center animate-slideIn mt-6">
        <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-gray-900">
          Vajad personaliseeritud lahendust?
        </h3>
        <button
          onClick={() => navigate("/hinnaparing")}
          className="bg-red-600 hover:bg-red-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-md font-semibold text-base sm:text-lg transition-all duration-300 transform hover:scale-105"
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
