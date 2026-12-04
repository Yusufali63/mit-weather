import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {

  // Set Kathmandu as the default city
  const [city, setCity] = useState("Kathmandu");

  // Load the saved temperature unit from Local Storage
  const [unit, setUnit] = useState(() => {
    return localStorage.getItem("mit-weather-unit") || "celsius";
  });

  // Save the temperature preference whenever it changes
  useEffect(() => {
    localStorage.setItem("mit-weather-unit", unit);
  }, [unit]);

  return (
    <div className="app">
      <Navbar />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                city={city}
                setCity={setCity}
                unit={unit}
                setUnit={setUnit}
              />
            }
          />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer>
        <p>MIT Weather | Weather information powered by Open-Meteo</p>
      </footer>
    </div>
  );
}

export default App;
