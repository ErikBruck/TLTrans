import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import Home from "./pages/Home";
import Kontakt from "./pages/Kontakt";
import Teenused from "./pages/Teenused";
import Hinnaparing from "./pages/Hinnapäring";
import Galerii from "./pages/Galerii";
import Meist from "./pages/Meist";

const App = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/kontakt" element={<Kontakt />} />
          <Route path="/teenused" element={<Teenused />} />
          <Route path="/hinnaparing" element={<Hinnaparing />} />
          <Route path="/galerii" element={<Galerii />} />
          <Route path="/meist" element={<Meist />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
