import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen w-full bg-white">
      <Navbar />

      {/* For non-home pages, main content uses padding & max-width */}
      <main className="flex-grow relative z-10 bg-white px-4 sm:px-6 py-8 sm:py-12 max-w-[1440px] mx-auto w-full">
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default Layout;
