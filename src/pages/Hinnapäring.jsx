import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import confetti from "canvas-confetti";
import { Clipboard } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext.jsx";
import { translations } from "../constants/translations.js";

const Hinnaparing = () => {
  const { language } = useLanguage();
  const t = translations[language]?.hinnaparing || translations["et"].hinnaparing;

  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    message: "",
  });
  const [status, setStatus] = useState(""); // "", "sending", "success", "error"

  const fields = t.fieldsArray || [
    { name: "from_name", type: "text", placeholder: t.fields?.from_name || "Nimi" },
    { name: "from_email", type: "email", placeholder: t.fields?.from_email || "E-post" },
    { name: "message", type: "textarea", rows: 7, placeholder: t.fields?.message || "Kirjeldage oma vedu" },
  ];

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    const templateParams = {
      from_name: formData.from_name,
      message: formData.message,
      reply_to: formData.from_email,
    };

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setStatus("success");
        setFormData({ from_name: "", from_email: "", message: "" });
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        setTimeout(() => setStatus(""), 3000);
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        setStatus("error");
        setTimeout(() => setStatus(""), 3000);
      });
  };

  return (
    <div className="bg-gray-50 text-gray-900 flex flex-col items-center px-6 py-6 font-sans">
      <div className="w-full max-w-3xl p-6 sm:p-8 border-2 border-gray-200 rounded-xl shadow-lg relative bg-white/90">
        {/* Sending overlay */}
        {status === "sending" && (
          <div className="absolute inset-0 bg-white/70 flex items-center justify-center z-10 rounded-xl">
            <div className="text-red-600 font-semibold text-lg animate-pulse">{t.sending || "Saadame..."}</div>
          </div>
        )}

        {/* Header */}
        <div className="text-center mb-6 animate-slideIn">
          <div className="flex justify-center mb-3">
            <Clipboard className="w-12 h-12 text-red-600 shadow-md" />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-3 tracking-tight text-gray-800 relative inline-block">
            {t.title || "Hinnapäring"}
            <span className="block w-20 h-1 bg-red-600 mx-auto mt-3 rounded-full"></span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t.subtitle || "Küsi pakkumist!"}
          </p>
          <p className="mt-1 text-gray-500 text-sm">{t.note || "Tööpäeviti vastame tunni aja jooksul."}</p>
        </div>

        {/* Form */}
        <div className="w-full border-2 border-red-600 rounded-xl p-6 sm:p-8 animate-slideIn shadow-md bg-white">
          <form className="space-y-5 relative" onSubmit={handleSubmit}>
            {fields.map((field, index) =>
              field.type === "textarea" ? (
                <textarea
                  key={index}
                  name={field.name}
                  placeholder={field.placeholder}
                  required
                  rows={field.rows}
                  value={formData[field.name]}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-50 border border-gray-300 rounded-md transition-all duration-200"
                />
              ) : (
                <input
                  key={index}
                  type={field.type}
                  name={field.name}
                  placeholder={field.placeholder}
                  required
                  value={formData[field.name]}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-50 border border-gray-300 rounded-md transition-all duration-200"
                />
              )
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              className={`btn-animate w-full py-3 text-white font-semibold transition-all duration-300 shadow-md ${
                status === "sending" ? "bg-gray-400 cursor-not-allowed" : "bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600"
              }`}
            >
              {status === "sending" ? t.sending || "Saadame..." : t.cta || "Saada"}
            </button>
          </form>

          {status === "success" && (
            <div className="mt-4 text-green-700 font-semibold animate-fadeIn">
              {t.success || "Pakkumine saadetud! ✅"}
            </div>
          )}
          {status === "error" && (
            <div className="mt-4 text-red-700 font-semibold animate-fadeIn">
              {t.error || "Midagi läks valesti. Proovi uuesti."}
            </div>
          )}
        </div>

        {/* FAQ / collapsible section */}
        <div className="mt-8 max-w-2xl mx-auto space-y-3">
          <details className="p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
            <summary className="font-semibold cursor-pointer">{t.faq?.question1 || "Kas ma saan lisada erisoove?"}</summary>
            <p className="mt-2 text-gray-600">{t.faq?.answer1 || "Jah! Lisage kõik erisoovid Kirjelduse lahtrisse."}</p>
          </details>

          <details className="p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
            <summary className="font-semibold cursor-pointer">{t.faq?.question2 || "Kui kiiresti saan vastuse?"}</summary>
            <p className="mt-2 text-gray-600">{t.faq?.answer2 || "Tööpäeviti tavaliselt tunni jooksul. Kui päring saadetakse nädalavahetusel, vastame esimesel tööpäeval."}</p>
          </details>
        </div>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes slideIn {
            0% { opacity: 0; transform: translateY(20px); }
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

          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
          .animate-pulse {
            animation: pulse 1s infinite;
          }

          @keyframes buttonBounce {
            0%   { transform: scale(1); }
            40%  { transform: scale(1.05); }
            60%  { transform: scale(1.03); }
            80%  { transform: scale(1.05); }
            100% { transform: scale(1.05); }
          }
          .btn-animate {
            transition: transform 0.2s ease;
            border-radius: 0.375rem;
          }
          .btn-animate:hover {
            animation: buttonBounce 0.3s ease forwards;
          }
        `}
      </style>
    </div>
  );
};

export default Hinnaparing;
