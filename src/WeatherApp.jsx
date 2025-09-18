// src/WeatherApp.js
// src/WeatherApp.js
import React, { useEffect, useRef, useState } from "react";
import WeatherBox from "./WeatherBox";
import Info from "./Info";
import { motion } from "framer-motion";
import gsap from "gsap";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const cloudA = useRef(null);
  const cloudB = useRef(null);
  const cloudC = useRef(null);
  const sunMoon = useRef(null);

  // Initialize with default city
  useEffect(() => {
    fetchWeather("Bangalore");
  }, []);

  // Animate clouds + sun/moon
  useEffect(() => {
    if (!cloudA.current || !cloudB.current || !cloudC.current || !sunMoon.current) return;

    const animateCloud = (cloud, duration, delay) => {
      // Calculate total distance: move beyond screen width for seamless loop
      const distance = window.innerWidth + cloud.offsetWidth;

      gsap.to(cloud, {
        x: distance,
        duration,
        delay,
        repeat: -1,
        ease: "linear",
        modifiers: {
          x: gsap.utils.unitize(x => {
            const num = parseFloat(x);
            return num % distance;
          }),
        },
      });
    };

    animateCloud(cloudA.current, 60, 0);
    animateCloud(cloudB.current, 80, 10);
    animateCloud(cloudC.current, 100, 20);

    gsap.to(sunMoon.current, { rotation: 360, duration: 80, repeat: -1, ease: "linear" });
  }, []);

  const fetchWeather = async (city) => {
    setLoading(true);
    setError("");
    try {
      const API_KEY = "69985ad192f8d7d4f8f7e557c9a601a7"; // Replace with your OpenWeather key
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("City not found");
      const data = await res.json();

      setWeatherInfo({
        temp: data.main.temp,
        feels_like: data.main.feels_like,
        humidity: data.main.humidity,
        pressure: data.main.pressure,
        weather: {
          main: data.weather[0].main,
          description: data.weather[0].description,
          icon: data.weather[0].icon,
        },
        location: data.name,
        country: data.sys.country,
      });
    } catch (err) {
      setError(err.message);
      setWeatherInfo(null);
    } finally {
      setLoading(false);
    }
  };

  const isDay = weatherInfo?.weather?.icon?.includes("d");
  const bgColor = isDay
    ? "linear-gradient(135deg, #74ebd5, #9face6)"
    : "linear-gradient(135deg, #2c3e50, #4a5568)";

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-start overflow-hidden"
      style={{ background: bgColor }}
    >
      {/* Sun / Moon */}
      <div
        ref={sunMoon}
        className={`absolute top-6 right-6 w-20 h-20 md:w-28 md:h-28 rounded-full shadow-2xl z-10 transition-colors duration-500 ${
          isDay ? "bg-yellow-300" : "bg-gray-300"
        }`}
      ></div>

      {/* Floating Clouds Container (behind everything) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <svg
          ref={cloudA}
          className="absolute top-20 left-0 w-48 h-24 opacity-70"
          viewBox="0 0 64 32"
        >
          <path fill="white" d="M20 24h28a10 10 0 0 0 0-20 14 14 0 0 0-28 0 10 10 0 0 0 0 20z" />
        </svg>
        <svg
          ref={cloudB}
          className="absolute top-36 left-0 w-60 h-32 opacity-60"
          viewBox="0 0 64 32"
        >
          <path fill="white" d="M20 24h28a10 10 0 0 0 0-20 14 14 0 0 0-28 0 10 10 0 0 0 0 20z" />
        </svg>
        <svg
          ref={cloudC}
          className="absolute top-52 left-0 w-80 h-40 opacity-50"
          viewBox="0 0 64 32"
        >
          <path fill="white" d="M20 24h28a10 10 0 0 0 0-20 14 14 0 0 0-28 0 10 10 0 0 0 0 20z" />
        </svg>
      </div>

      {/* Header */}
      <motion.h1
        className="text-4xl font-extrabold text-white drop-shadow-lg mt-10 z-20 text-center"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Weather App {isDay ? "☀️" : "🌙"}
      </motion.h1>

      {/* Search Box */}
      <div className="w-full max-w-md z-20 mt-6 px-4">
        <WeatherBox onSearch={fetchWeather} loading={loading} />
        {error && <p className="text-red-300 text-center mt-2">{error}</p>}
      </div>

      {/* Weather Info Card */}
      {weatherInfo && (
        <motion.div
          className="w-full max-w-md z-20 mt-6 px-4"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Info info={weatherInfo} />
        </motion.div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
          <div className="bg-white/90 backdrop-blur p-6 rounded-2xl text-center">
            <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-gray-700 font-medium">Fetching weather...</p>
          </div>
        </div>
      )}
    </div>
  );
}
