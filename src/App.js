// src/App.js
import React, { useState } from "react";
import axios from "axios";

const API_KEY = "f2fecc8a07584e8c9e8224802240304"; // Replace with your WeatherAPI key

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const getWeather = async () => {
    try {
      const response = await axios.get(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`
      );
      setWeather(response.data);
      setError("");
    } catch (err) {
      setError("City not found. Try again.");
      setWeather(null);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen 
  bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-500 
  bg-[length:200%_200%] animate-gradient">

      <div className="bg-white rounded-xl shadow-lg p-8 w-96 text-center">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">🌤 Weather App</h1>

        <div className="flex mb-4">
          <input
            type="text"
            placeholder="Enter city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-1 px-4 py-2 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            onClick={getWeather}
            className="px-4 py-2 bg-indigo-500 text-white rounded-r-lg hover:bg-indigo-600 transition"
          >
            Search
          </button>
        </div>

        {error && <p className="text-red-500">{error}</p>}

        {weather && (
          <div className="mt-6">
            <h2 className="text-xl font-semibold text-gray-700">
              {weather.location.name}, {weather.location.country}
            </h2>
            <img
              src={weather.current.condition.icon}
              alt="weather icon"
              className="mx-auto my-4 w-20"
            />
            <p className="text-4xl font-bold text-gray-900">
              {weather.current.temp_c}°C
            </p>
            <p className="text-gray-600">{weather.current.condition.text}</p>
            <div className="flex justify-around mt-4 text-gray-600">
              <p>💧 {weather.current.humidity}%</p>
              <p>🌬 Wind: {(weather.current.wind_kph * 0.621371).toFixed(1)} mph</p>

            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;