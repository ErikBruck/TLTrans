import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import confetti from "canvas-confetti";

const Hinnaparing = () => {
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    message: "",
  });
  const [status, setStatus] = useState(""); // "", "sending", "success", "error"

  const fields = [
    { placeholder: "Nimi", type: "text", name: "from_name" },
    { placeholder: "E-post", type: "email", name: "from_email" },
    {
      placeholder: "Kirjeldage oma vedu",
      type: "textarea",
      rows: 10,
      name: "message",
    },
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .send(
        "service_6vcgq1s", // Your Service ID
        "template_7s3639n", // Your Template ID
        formData, // Form data
        "K5SlsN_bJSzTDEvJ2" // Your Public Key
      )
      .then(
        () => {
          setStatus("success");
          setFormData({ from_name: "", from_email: "", message: "" });

          // Fire confetti
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
          });

          setTimeout(() => setStatus(""), 3000);
        },
        () => {
          setStatus("error");
          setTimeout(() => setStatus(""), 3000);
        }
      );
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col items-center px-6 py-12">
      {/* Header */}
      <div className="text-center mb-8 animate-slideIn">
        <h1 className="text-5xl lg:text-6xl font-bold mb-6 tracking-tight text-gray-900 relative inline-block">
          Hinnapäring
          <span className="block w-16 h-1 bg-red-600 mx-auto mt-6"></span>
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
          Küsi pakkumist!
        </p>
      </div>

      {/* Form with red top border + black outline */}
      <div className="w-full max-w-2xl bg-gray-50 border-t-4 border-red-600 border-4 border-red p-6 sm:p-8 animate-slideIn shadow-sm">
        <form className="space-y-6" onSubmit={handleSubmit}>
          {fields.map((field, index) =>
            field.type === "textarea" ? (
              <textarea
                key={index}
                name={field.name}
                placeholder={field.placeholder}
                rows={field.rows}
                value={formData[field.name]}
                onChange={handleChange}
                className="w-full p-3 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500 border border-gray-300"
              />
            ) : (
              <input
                key={index}
                type={field.type}
                name={field.name}
                placeholder={field.placeholder}
                value={formData[field.name]}
                onChange={handleChange}
                className="w-full p-3 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500 border border-gray-300"
              />
            )
          )}
          <button
            type="submit"
            disabled={status === "sending"}
            className={`w-full py-3 text-white font-semibold transition-all duration-300 ${
              status === "sending"
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-red-600 hover:bg-red-500"
            }`}
          >
            {status === "sending" ? "Saadame..." : "Saada"}
          </button>
        </form>

        {/* Status Messages */}
        {status === "success" && (
          <div className="mt-4 text-green-700 font-semibold animate-fadeIn">
            Pakkumine saadetud! ✅
          </div>
        )}
        {status === "error" && (
          <div className="mt-4 text-red-700 font-semibold animate-fadeIn">
            Midagi läks valesti. Proovi uuesti.
          </div>
        )}
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes slideIn {
            0% { opacity: 0; transform: translateY(30px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-slideIn {
            animation: slideIn 0.7s ease-out forwards;
            will-change: transform, opacity;
          }

          @keyframes fadeIn {
            0% { opacity: 0; }
            100% { opacity: 1; }
          }
          .animate-fadeIn {
            animation: fadeIn 0.5s ease-out forwards;
          }
        `}
      </style>
    </div>
  );
};

export default Hinnaparing;
