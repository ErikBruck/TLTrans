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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
    <div className="bg-gray-50 text-gray-900 flex flex-col items-center px-6 py-0">
      <div className="w-full max-w-3xl p-4 sm:p-6 border-4 border-black rounded-lg shadow-sm relative">
        {/* Sending overlay */}
        {status === "sending" && (
          <div className="absolute inset-0 bg-white bg-opacity-70 flex items-center justify-center z-10 rounded-lg">
            <div className="text-red-600 font-semibold text-lg animate-pulse">{t.sending || "Saadame..."}</div>
          </div>
        )}

        {/* Header */}
        <div className="text-center mb-4 animate-slideIn">
          <div className="flex justify-center mb-2">
            <Clipboard className="w-12 h-12 text-red-600" />
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold mb-4 tracking-tight text-gray-900 relative inline-block">
            {t.title || "Hinnapäring"}
            <span className="block w-16 h-1 bg-red-600 mx-auto mt-4"></span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            {t.subtitle || "Küsi pakkumist!"}
          </p>
          <p className="mt-1 text-gray-600 text-sm">{t.note || "Tööpäeviti vastame tunni aja jooksul."}</p>
        </div>

        {/* Form */}
        <div className="w-full bg-gray-50 border-4 border-red-600 rounded-lg p-4 sm:p-6 animate-slideIn shadow-sm">
          <form className="space-y-4 relative" onSubmit={handleSubmit}>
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
                status === "sending" ? "bg-gray-400 cursor-not-allowed" : "bg-red-600 hover:bg-red-500"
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
        <div className="mt-6 max-w-2xl mx-auto">
          <details className="mb-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
            <summary className="font-semibold cursor-pointer">
              {t.faq?.question1 || "Kas ma saan lisada erisoove?"}
            </summary>
            <p className="mt-1 text-gray-700">
              {t.faq?.answer1 || "Jah! Lisage kõik erisoovid Kirjelduse lahtrisse."}
            </p>
          </details>

          <details className="mb-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
            <summary className="font-semibold cursor-pointer">
              {t.faq?.question2 || "Kui kiiresti saan vastuse?"}
            </summary>
            <p className="mt-1 text-gray-700">
              {t.faq?.answer2 || "Tööpäeviti tavaliselt tunni jooksul. Kui päring saadetakse nädalavahetusel, vastame esimesel tööpäeval."}
            </p>
          </details>
        </div>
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

          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
          .animate-pulse {
            animation: pulse 1s infinite;
          }
        `}
      </style>
    </div>
  );
};

export default Hinnaparing;
