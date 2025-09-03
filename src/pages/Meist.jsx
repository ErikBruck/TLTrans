import React from "react";
import { Info } from "lucide-react"; // Import Info icon
import truckImg from "../assets/galerii/rekkapilt1.jpg"; // Import the image

const Meist = () => {
  return (
    <div className="bg-gray-50 text-gray-900 flex flex-col items-center px-4 sm:px-6 py-12">
      {/* Content Container with sharp edges */}
      <div className="bg-white p-8 w-full max-w-6xl">
        {/* Header Section */}
        <div className="text-center mb-10 animate-slideIn max-w-4xl mx-auto">
          {/* Icon Accent */}
          <div className="flex justify-center mb-4">
            <Info className="w-12 h-12 text-red-600" />
          </div>

          <h1 className="text-5xl lg:text-6xl font-bold mb-3 tracking-tight relative inline-block">
            Meist
            <span className="block w-16 h-1 bg-red-600 mx-auto mt-3"></span>
          </h1>

          <div className="text-lg lg:text-xl text-gray-700 leading-relaxed space-y-6 mt-6">
            <p>
              TL-Trans on usaldusväärne transpordiettevõte enam kui{" "}
              <span className="text-red-500 font-medium">10-aastase kogemusega.</span>{" "}
              Pakume kvaliteetset ja professionaalset transporditeenust nii Eestis kui ka rahvusvaheliselt.
            </p>

            <p>
              Meie kogemus ja professionaalne meeskond tagavad, et teie{" "}
              <span className="text-red-500 font-medium">kaup jõuab sihtkohta turvaliselt ja õigeaegselt.</span>
            </p>

            <p>
              Tent-, platvorm- ja erivedu{" "}
              <span className="text-red-500 font-medium">vastavalt teie vajadusele.</span>
            </p>
          </div>
        </div>

        {/* Image Section */}
        <div className="animate-fadeIn max-w-4xl mx-auto w-full">
          <div className="relative overflow-hidden rounded-lg">
            <img
              src={truckImg}
              alt="TL-Trans transport trucks"
              className="w-full h-64 lg:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>

          {/* Caption */}
          <p className="text-center text-sm text-gray-600 mt-4 italic">
            Kaasaegsed veokid tagavad kiire ja usaldusväärse teenuse.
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
