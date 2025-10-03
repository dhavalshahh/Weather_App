import { motion } from "framer-motion"; 
import React from "react";

const WeatherCard = ({ weather }) => {
  
  const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`;
  const temp = Math.round(weather.main.temp);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { 
        staggerChildren: 0.1 
      } 
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };
  
  const tempVariants = {
      hidden: { scale: 0.5, opacity: 0 },
      visible: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 20 } }
  };
  
  const iconVariants = {
      hidden: { x: -50, opacity: 0 },
      visible: { x: 0, opacity: 1 }
  };


  return (
    <motion.div
      className="mt-6 p-4 rounded-lg"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h2 className="text-3xl font-bold text-center text-blue-300 mb-4" variants={itemVariants}>
        {weather.name}, {weather.sys.country}
      </motion.h2>
      
      <div className="flex justify-center items-center mt-4 mb-6 border-b border-gray-700 pb-4">
        <motion.img
          src={iconUrl}
          alt={weather.weather[0].description}
          className="w-24 h-24"
          variants={iconVariants}
        />
        <motion.p 
          className="text-7xl font-extrabold ml-4 text-white" 
          variants={tempVariants}
        >
          {temp}°<span className="text-4xl font-light text-gray-400">C</span>
        </motion.p>
      </div>

      <motion.p className="text-center text-lg text-gray-300 capitalize font-medium mb-6" variants={itemVariants}>
        {weather.weather[0].description}
      </motion.p>

      <div className="grid grid-cols-2 gap-4">
        <motion.div className="text-center p-3 rounded-md border border-gray-700 hover:border-blue-500 transition-all duration-300" variants={itemVariants}>
          <p className="text-gray-400 text-sm">Feels like</p>
          <p className="font-extrabold text-xl text-yellow-400">
            {Math.round(weather.main.feels_like)}°C
          </p>
        </motion.div>
        
        <motion.div className="text-center p-3 rounded-md border border-gray-700 hover:border-blue-500 transition-all duration-300" variants={itemVariants}>
          <p className="text-gray-400 text-sm">Humidity</p>
          <p className="font-extrabold text-xl text-teal-400">
            {weather.main.humidity}%
          </p>
        </motion.div>
        
        <motion.div className="text-center p-3 rounded-md border border-gray-700 hover:border-blue-500 transition-all duration-300" variants={itemVariants}>
          <p className="text-gray-400 text-sm">Wind Speed</p>
          <p className="font-extrabold text-xl text-purple-400">
            {weather.wind.speed} m/s
          </p>
        </motion.div>
        
        <motion.div className="text-center p-3 rounded-md border border-gray-700 hover:border-blue-500 transition-all duration-300" variants={itemVariants}>
          <p className="text-gray-400 text-sm">Pressure</p>
          <p className="font-extrabold text-xl text-orange-400">
            {weather.main.pressure} hPa
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default WeatherCard;