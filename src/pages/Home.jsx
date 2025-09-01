import React from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";


const Home = () => {
  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover min-w-full min-h-full"
        src="/background.mp4"
        autoPlay
        muted
        loop
        playsInline
        style={{
          width: '100vw',
          height: '100vh',
          objectFit: 'cover'
        }}
      />

      <div className="absolute inset-0 flex flex-col justify-between z-10">
        <div className="flex-1 flex items-center px-16 lg:px-24">
          <div className="max-w-4xl">
            <h1 className="text-6xl lg:text-8xl font-thin text-white mb-8 leading-none tracking-tight">
              A tradition of{" "}
              <span className="font-light italic">trust</span>
            </h1>

            <p className="text-xl lg:text-2xl text-white/90 mb-12 font-light leading-relaxed max-w-2xl">
              Professionaalne transporditeenus Eestis ja rahvusvaheliselt.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <Link
                to="/hinnaparing"
                className="inline-flex items-center justify-center bg-red-600 hover:bg-red-800 text-white px-8 py-4 text-lg font-light tracking-wide transition-all duration-500"
              >
                Küsi hinnapakkumist
              </Link>

              <Link
                to="/teenused"
                className="inline-flex items-center text-white/80 border border-white/20 hover:border-white/40 hover:bg-white/5 px-8 py-4 text-lg font-light tracking-wide transition-all duration-500 backdrop-blur-sm"
              >
                Teenused
              </Link>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default Home;
