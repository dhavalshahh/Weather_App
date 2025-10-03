import React, { useState } from "react";

const SearchBar = ({ fetchWeather }) => {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      fetchWeather(city);
      setCity("");
    }
  };

  return (
    <form className="flex" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="flex-1 p-3 border border-gray-600 bg-gray-700 text-white rounded-l-lg outline-none focus:border-blue-500 border-r-0 placeholder-gray-400"
      />
      <button
        className="bg-blue-500 text-white cursor-pointer px-4 py-3 hover:bg-blue-600 rounded-r-lg font-semibold transition duration-200"
        type="submit"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;