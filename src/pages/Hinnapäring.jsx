import React from "react";

const Hinnaparing = () => {
  const fields = [
    { placeholder: "Nimi", type: "text" },
    { placeholder: "E-post", type: "email" },
    { placeholder: "Kirjeldage oma vedu", type: "textarea", rows: 10 },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 relative overflow-hidden flex flex-col items-center px-6 py-12">
      
      
      <div className="text-center mb-10 animate-slideIn">
        <h1 className="text-5xl lg:text-6xl font-thick mb-4 tracking-tight text-gray-900">
          Hinnapäring
        </h1>
        <p className="text-lg lg:text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
          Küsi pakkumist!
        </p>
      </div>

      
      <div className="w-full max-w-2xl bg-gradient-to-br from-gray-100/50 to-gray-200/20 backdrop-blur-xl border border-gray-200 p-6 animate-slideIn">
        <form className="space-y-6">
          {fields.map((field, index) =>
            field.type === "textarea" ? (
              <textarea
                key={index}
                placeholder={field.placeholder}
                rows={field.rows}
                className="w-full p-3 bg-white/10 text-gray-900 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-gray-400 border border-gray-300"
              ></textarea>
            ) : (
              <input
                key={index}
                type={field.type}
                placeholder={field.placeholder}
                className="w-full p-3 bg-white/10 text-gray-900 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-gray-400 border border-gray-300"
              />
            )
          )}
          <button
            type="submit"
            className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
          >
            Saada
          </button>
        </form>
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
        `}
      </style>
    </div>
  );
};

export default Hinnaparing;
