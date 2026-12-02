/*
 * Student: Norma Long
 * Assignment: Week 6 - Navigation
 * Date: December 1, 2026
 * Purpose: Defines the main page layout and routes between the three pages.
 */
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Inventions from "./pages/Inventions";
import Future from "./pages/Future";

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/inventions" element={<Inventions />} />
          <Route path="/future" element={<Future />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;