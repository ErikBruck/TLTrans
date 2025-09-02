import React, { useState } from "react";

const Meist = () => {
  const [isImageOpen, setIsImageOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-gray-900 relative overflow-hidden">
      <div className="relative z-10 flex flex-col items-center justify-center px-6 py-12 h-full pt-24">
        {/* Header Section */}
        <div className="text-center animate-slideIn max-w-4xl">
          <h1 className="text-5xl lg:text-6xl font-thick mb-8 tracking-tight text-gray-900">
            Meist
          </h1>
          
          <div className="text-lg lg:text-xl text-gray-700 leading-relaxed space-y-6">
            <p>
              TL-Trans on usaldusväärne transpordiettevõte enam kui <span className="text-red-500 font-medium">10-aastase kogemusega. </span>
              Pakume kvaliteetseid ja professionaalseid 
              transporditeenuseid nii Eestis kui ka rahvusvaheliselt, keskendudes Eesti-Soome-Eesti liinile.
            </p>
            
            <p>
              Oleme spetsialiseerunud kaubaveo lahendustele, pakkudes paindlikku teenust 
              alates kohalikest vedudest kuni rahvusvaheliste marsruutideni.
              Meie kogemus ja professionaalne meeskond tagavad, et <span className="text-blue-500 font-medium">teie kaup jõuab sihtkohta turvaliselt ja õigeaegselt.</span>
            </p>

             <p>
               Tent-, platvorm- ja erivedu <span className="text-green-500 font-medium">vastavalt teie vajadusele.</span>
            </p>
          </div>
        </div>

        {/* Image Section */}
        <div className="mt-12 animate-fadeIn max-w-4xl w-full">
          <div className="relative rounded-lg overflow-hidden shadow-2xl">
            <img 
              src="/rekkapilt1.jpg"
              alt="TL-Trans transport trucks"
              className="w-full h-64 lg:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
          
          {/* Optional caption */}
          <p className="text-center text-sm text-gray-600 mt-4 italic">
            Meie kaasaegsed veokid tagavad usaldusväärse ja professionaalse teenuse
          </p>
        </div>
      </div>

      {/* Custom Animations */}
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
            animation: fadeIn 1.2s ease-out 0.5s forwards;
            opacity: 0;
          }
        `}
      </style>
    </div>
  );
};

export default Meist;
