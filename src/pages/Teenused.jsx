import React from "react";
import { Truck, Package, Warehouse, ArrowDown } from "lucide-react";

const Teenused = () => {
  const services = [
    {
      icon: <Truck className="text-red-500 w-8 h-8" />,
      title: "Eestisisesed veod",
      description: "Paindlikud ja turvalised kohaliku kaubaveo lahendused kogu Eestis.",
      gradient: "from-red-100/50 to-red-200/20"
    },
    {
      icon: <Package className="text-blue-500 w-8 h-8" />,
      title: "Rahvusvaheline kaubavedu",
      description: "Usaldusväärne rahvusvaheline kaubavedu, keskendudes Eesti–Soome–Eesti liinile.",
      gradient: "from-blue-100/50 to-blue-200/20"
    },
    {
      icon: <Warehouse className="text-emerald-500 w-8 h-8" />,
      title: "Tent-, platvorm- ja erivedu",
      description: "Kohandatud veod vastavalt teie kauba suurusele ja vajadustele.",
      gradient: "from-emerald-100/50 to-emerald-200/20"
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 relative overflow-hidden">
      <div className="relative z-10 flex flex-col items-center px-6 py-12">
        
        
        <div className="text-center mb-10 animate-slideIn">
          <h1 className="text-5xl lg:text-6xl font-thick mb-4 tracking-tight text-gray-900">
            Teenused
          </h1>
          <p className="text-lg lg:text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Kiire, turvaline ja paindlik kaubavedu.
          </p>
        </div>
        
        
        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl w-full mb-10">
          {services.map((service, index) => (
            <div
              key={index}
              className={`relative bg-gradient-to-br ${service.gradient} backdrop-blur-xl border border-gray-200 rounded-none p-6 animate-slideIn`}
              style={{ animationDelay: `${0.3 + index * 0.2}s` }}
            >
              <div className="relative z-10">
               
                <div className="mb-4">
                  <div className="w-12 h-12 bg-gray-100 flex items-center justify-center rounded-none">
                    {service.icon}
                  </div>
                </div>
                
                
                <h2 className="font-bold text-xl mb-3 text-gray-900">
                  {service.title}
                </h2>
                <p className="text-gray-700 leading-relaxed text-base">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        
        <div className="flex flex-col items-center mb-6 animate-bounce-subtle">
          <ArrowDown className="text-red-500 w-8 h-8 animate-pulse" />
        </div>
        
        
        <div className="text-center animate-slideIn animation-delay-1000">
          <h3 className="text-2xl font-semibold mb-4 text-gray-900">
            Vajad personaliseeritud lahendust?
          </h3>
          <p className="text-gray-700 mb-8 max-w-2xl mx-auto">
                      
          </p>
          <button className="bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-none font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
            Küsi hinnapakkumist
          </button>
        </div>
      </div>
      
      
      <style>
        {`
          @keyframes slideIn {
            0% { opacity: 0; transform: translateY(30px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-slideIn {
            animation: slideIn 1s ease-out forwards;
          }
          .animate-bounce-subtle {
            animation: bounce-subtle 2s infinite;
          }
          @keyframes bounce-subtle {
            0%, 20%, 50%, 80%, 100% {
              transform: translateY(0);
            }
            40% {
              transform: translateY(-10px);
            }
            60% {
              transform: translateY(-5px);
            }
          }
        `}
      </style>
    </div>
  );
};

export default Teenused;
