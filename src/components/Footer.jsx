import React from "react";
import { FaFacebookF, FaInstagram, FaPhone, FaEnvelope } from "react-icons/fa";

const Footer = ({ className }) => {
  const handleEmailClick = (e) => {
    e.preventDefault();
    const gmailUrl = "https://mail.google.com/mail/?view=cm&to=info@tl-trans.ee";
    const mailtoUrl = "mailto:info@tl-trans.ee";

    // Try opening Gmail
    const newWindow = window.open(gmailUrl, "_blank");
    if (!newWindow || newWindow.closed || typeof newWindow.closed === "undefined") {
      // Popup blocked or failed, fallback to mailto
      window.location.href = mailtoUrl;
    }
  };

  return (
    <footer className={`bg-black text-center py-7 space-y-4 w-full ${className}`}>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-white/90 text-xs sm:text-sm font-light tracking-widest uppercase px-4">
        <a
          href="tel:+37255595100"
          className="flex items-center gap-2 hover:text-red-500 transform transition-transform duration-200 hover:scale-110"
        >
          <FaPhone />
          <span className="truncate">+372 5559 5100</span>
        </a>

        <p className="truncate">© {new Date().getFullYear()} TL-Trans OÜ</p>

        <a
          href="mailto:info@tl-trans.ee"
          onClick={handleEmailClick}
          className="flex items-center gap-2 hover:text-blue-400 transform transition-transform duration-200 hover:scale-110"
        >
          <FaEnvelope />
          <span className="truncate">info@tl-trans.ee</span>
        </a>
      </div>

      <div className="flex justify-center space-x-8 mt-2">
        <a
          href="https://www.facebook.com/profile.php?id=100057526844820"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-blue-600 transform transition-transform duration-200 hover:scale-125"
        >
          <FaFacebookF size={24} />
        </a>

        <a
          href="https://www.instagram.com/tltrans_/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-pink-500 transform transition-transform duration-200 hover:scale-125"
        >
          <FaInstagram size={24} />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
