import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Layout from "./components/Layout";

import Home from "./pages/Home";
import Kontakt from "./pages/Kontakt";
import Teenused from "./pages/Teenused";
import Hinnaparing from "./pages/Hinnapäring";
import Galerii from "./pages/Galerii";
import Meist from "./pages/Meist";

import { LanguageProvider } from "./contexts/LanguageContext.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx"; // <-- Import ScrollToTop

// Wrap your Routes in a component that handles scroll
const AppRoutes = () => {
  const location = useLocation();

  // Home is outside <main> padding constraints
  return location.pathname === "/" ? (
    <Home />
  ) : (
    <Routes>
      <Route path="/kontakt" element={<Kontakt />} />
      <Route path="/teenused" element={<Teenused />} />
      <Route path="/hinnaparing" element={<Hinnaparing />} />
      <Route path="/galerii" element={<Galerii />} />
      <Route path="/meist" element={<Meist />} />
    </Routes>
  );
};

const App = () => {
  return (
    <LanguageProvider>
      <Router>
        {/* ScrollToTop ensures all routes start at top on navigation */}
        <ScrollToTop />
        <Layout>
          <AppRoutes />
        </Layout>
      </Router>
    </LanguageProvider>
  );
};

export default App;
