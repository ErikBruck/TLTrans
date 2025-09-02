import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = ({ children }) => {
  return (
    <div className="relative w-full min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-grow relative z-10 bg-white">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
