/// src/WeatherBox.js
import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";

export default function WeatherBox({ onSearch, loading }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query.trim());
  };

  const handleGeolocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
            );
            const data = await res.json();
            const city =
              data.address.city || data.address.town || data.address.village;
            if (city) onSearch(city);
          } catch (err) {
            alert("Could not get location name.");
          }
        },
        () => alert("Geolocation access denied.")
      );
    } else {
      alert("Geolocation not supported.");
    }
  };

  return (
    <div className="bg-black/40 rounded-xl p-5 shadow-lg space-y-4">
      {/* Search Input */}
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search city..."
          className="w-full bg-black/30 text-white placeholder-gray-400 px-4 py-3 rounded-lg pr-10 focus:outline-none"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-white transition"
        >
          {loading ? "⏳" : <FiSearch size={20} />}
        </button>
      </form>

      {/* Geolocation Button */}
      <button
        type="button"
        onClick={handleGeolocation}
        disabled={loading}
        className="w-full py-2 bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-medium rounded-lg transition text-sm"
      >
        📍 Use My Location
      </button>
    </div>
  );
}
