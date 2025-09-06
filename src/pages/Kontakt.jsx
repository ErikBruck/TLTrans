import React from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext.jsx";
import { translations } from "../constants/translations.js";

const Kontakt = () => {
  const { language } = useLanguage();
  const t = translations[language]?.kontakt || translations["et"].kontakt;

  const iconMap = {
    "Telefon": <Phone className="text-red-600 w-10 h-10" />,
    "Phone": <Phone className="text-red-600 w-10 h-10" />,
    "Puhelin": <Phone className="text-red-600 w-10 h-10" />,
    "Телефон": <Phone className="text-red-600 w-10 h-10" />,
    "Asukoht": <MapPin className="text-green-600 w-10 h-10" />,
    "Location": <MapPin className="text-green-600 w-10 h-10" />,
    "Sijainti": <MapPin className="text-green-600 w-10 h-10" />,
    "Адрес": <MapPin className="text-green-600 w-10 h-10" />,
    "E-post": <Mail className="text-blue-500 w-10 h-10" />,
    "Email": <Mail className="text-blue-500 w-10 h-10" />,
    "Sähköposti": <Mail className="text-blue-500 w-10 h-10" />,
    "Электронная почта": <Mail className="text-blue-500 w-10 h-10" />,
  };

  const handleEmailClick = (e, email) => {
    e.preventDefault();
    const gmailUrl = `https://mail.google.com/mail/?view=cm&to=${email}`;
    const mailtoUrl = `mailto:${email}`;

    const newWindow = window.open(gmailUrl, "_blank");
    if (!newWindow || newWindow.closed || typeof newWindow.closed === "undefined") {
      window.location.href = mailtoUrl;
    }
  };

  return (
    <div className="bg-gray-50 text-gray-900 flex flex-col items-center px-4 sm:px-6 py-4">
      {/* Header */}
      <div className="text-center mb-10 animate-slideIn">
        <div className="flex justify-center mb-4">
          <Send className="w-12 h-12 text-red-600" />
        </div>
        <h1 className="text-5xl lg:text-6xl font-bold mb-3 tracking-tight relative inline-block">
          {t.title}
          <span className="block w-16 h-1 bg-red-600 mx-auto mt-3"></span>
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
          {t.subtitle}
        </p>
      </div>

      {/* Contact Cards */}
      <div className="grid gap-6 w-full max-w-7xl md:grid-cols-2 lg:grid-cols-3">
        {t.cards.map((contact, index) => (
          <div
            key={index}
            className="bg-white border-t-4 border-red-600 shadow-sm p-6 flex flex-col items-center text-center transition-shadow duration-300 hover:shadow-md aspect-square"
          >
            <div className="mb-4 flex items-center justify-center w-14 h-14 bg-gray-100 rounded-full">
              {iconMap[contact.title]}
            </div>
            <h2 className="font-bold text-lg sm:text-xl mb-2 text-gray-900">
              {contact.title}
            </h2>

            {contact.hasMap ? (
              <>
                <p className="text-gray-700 mb-4 text-sm sm:text-base">{contact.content}</p>
                <div className="w-full h-32 overflow-hidden rounded">
                  <iframe
                    title="Google Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2028.5!2d24.6158!3d59.3489!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4692949c8c7b1f1b%3A0x5b7c7b7b7b7b7b7b!2sLaagri%2C%20Saue%20Parish%2C%20Harju%20County%2C%20Estonia!5e0!3m2!1sen!2see!4v1688389070888!5m2!1sen!2see"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </>
            ) : (
              <>
                {contact.title.includes("post") || contact.title.includes("mail") || contact.title.includes("Email") || contact.title.includes("почта") ? (
                  <a
                    href={contact.link}
                    onClick={(e) => handleEmailClick(e, contact.content)}
                    className="text-gray-700 mt-2 transition-all duration-300 hover:text-blue-500 hover:scale-110"
                  >
                    {contact.content}
                  </a>
                ) : (
                  <a
                    href={contact.link}
                    className="text-gray-700 mt-2 transition-all duration-300 hover:text-red-500 hover:scale-110"
                  >
                    {contact.content}
                  </a>
                )}

                {contact.extraText && (
                  <p className="text-gray-500 text-sm mt-3 italic">{contact.extraText}</p>
                )}
              </>
            )}
          </div>
        ))}
      </div>

      {/* Slide-in animation */}
      <style>
        {`
          @keyframes slideIn {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-slideIn {
            animation: slideIn 0.8s ease-out forwards;
            will-change: transform, opacity;
          }
        `}
      </style>
    </div>
  );
};

export default Kontakt;
