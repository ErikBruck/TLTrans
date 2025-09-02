import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";

const Kontakt = () => {
  const contactInfo = [
    {
      icon: <Phone className="text-red-500 w-8 h-8" />,
      title: "Telefon",
      content: "+372 5559 5100 ",
      link: "tel:+37255595100",
      gradient: "from-red-100/50 to-red-200/20"
    },
    {
      icon: <MapPin className="text-emerald-400 w-8 h-8" />,
      title: "Asukoht",
      content: "Laagri, Estonia",
      gradient: "from-emerald-100/50 to-emerald-200/20",
      hasMap: true
    },
    {
      icon: <Mail className="text-blue-400 w-8 h-8" />,
      title: "E-post",
      content: "info@tl-trans.ee",
      link: "mailto:info@ettevote.ee",
      gradient: "from-blue-100/50 to-blue-200/20"
    }
  ];

  return (
    <div className="bg-white text-gray-900 relative overflow-hidden h-full">
      <div className="relative z-10 flex flex-col items-center px-6 py-8 pb-12">
        
        <div className="text-center mb-8 animate-slideIn">
          <h1 className="text-5xl lg:text-6xl font-thick mb-4 tracking-tight text-gray-900">
            Kontakt
          </h1>
          <p className="text-lg lg:text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Võta meiega ühendust
          </p>
        </div>

       
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full">
          {contactInfo.map((contact, index) => (
            <div
              key={index}
              className={`relative bg-gradient-to-br ${contact.gradient} backdrop-blur-xl border border-gray-200 p-6 animate-slideIn`}
              style={{ animationDelay: `${0.3 + index * 0.2}s` }}
            >
              <div className="relative z-10">
               
                <div className="mb-4 flex justify-center">
                  <div className="w-12 h-12 bg-gray-100 flex items-center justify-center">
                    {contact.icon}
                  </div>
                </div>

               
                <h2 className="font-bold text-xl mb-4 text-gray-900 text-center">
                  {contact.title}
                </h2>

                
                {contact.hasMap ? (
                  <>
                    <p className="text-gray-700 mb-4 text-center">{contact.content}</p>
                    <div className="w-full h-32 overflow-hidden">
                      <iframe
                        title="Google Map"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2028.5!2d24.6158!3d59.3489!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4692949c8c7b1f1b%3A0x5b7c7b7b7b7b7b7b!2sLaagri%2C%20Saue%20Parish%2C%20Harju%20County%2C%20Estonia!5e0!3m2!1sen!2see!4v1688389070888!5m2!1sen!2see"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                  </>
                ) : (
                  <div className="text-center">
                    <a
                      href={contact.link}
                      className="text-gray-700 hover:text-red-500 hover:scale-110 transition-all duration-300 inline-block"
                    >
                      {contact.content}
                    </a>
                    <div className="mt-4 text-sm text-gray-500">
                      {contact.title === "Telefon" ? "Vastame argipäeviti 9:00 - 17:00" : "Vastame 24h jooksul"}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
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
        `}
      </style>
    </div>
  );
};

export default Kontakt;
