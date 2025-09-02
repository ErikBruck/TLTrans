import React from "react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-center py-6">
      <p className="text-white/90 text-xs font-light tracking-widest uppercase">
        © {new Date().getFullYear()} TL-Trans OÜ
      </p>

      <div className="mt-4 flex justify-center space-x-4">
        <a
          href="https://www.facebook.com/profile.php?id=100057526844820"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-blue-600 transform transition-transform duration-200 hover:scale-150"
        >
          <FaFacebookF size={20} />
        </a>

        <a
          href="https://www.instagram.com/tltrans_/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-pink-500 transform transition-transform duration-200 hover:scale-150"
        >
          <FaInstagram size={20} />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
