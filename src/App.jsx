import { useState } from "react";
import axios from "axios";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import { motion } from "framer-motion"; 

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_API_KEY;
  const API_URL = `https://api.openweathermap.org/data/2.5/weather`;

  const fetchWeather = async (city) => {
    setLoading(true);
    setError("");
    try {
      const url = `${API_URL}?q=${city}&units=metric&appid=${API_KEY}`;
      const response = await axios.get(url);
      console.log(response.data);
      setWeather(response.data);
    } catch (err) {
      if (axios.isAxiosError(err) && err.response && err.response.status === 404) {
        setError("City not found. Please try again.");
      } else {
        setError("An error occurred. Please try again later.");
      }
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-950 relative overflow-hidden"> 

      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black opacity-90"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      />

      <motion.div
        className="bg-black/50 backdrop-blur-md text-white rounded-xl shadow-2xl shadow-blue-500/20 p-8 max-w-lg w-full z-20 border border-gray-700"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 80, delay: 0.2 }}
      >
        <h1 className="text-4xl font-extrabold text-center mb-8 text-blue-400">
          Today's Weather 
        </h1>
        <SearchBar fetchWeather={fetchWeather} />
        {loading && <p className="text-center mt-4 text-blue-300">Loading...</p>}
        {error && <p className="text-red-400 text-center mt-4">{error}</p>}


        {weather && <WeatherCard weather={weather} />}
      </motion.div>
    </div>
  );
}

export default App;