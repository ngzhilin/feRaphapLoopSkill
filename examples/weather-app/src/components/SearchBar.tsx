import React, { useState } from 'react';
import { useWeather } from '../context/WeatherContext';

export default function SearchBar() {
  const [city, setCity] = useState('');
  const { searchByCity, state } = useWeather();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      searchByCity(city.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
      <div className="relative">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Search for a city..."
          className="w-full px-4 py-3 rounded-lg bg-white/90 backdrop-blur shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          disabled={state.loading}
        />
        <button
          type="submit"
          disabled={state.loading || !city.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-1.5 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {state.loading ? 'Loading...' : 'Search'}
        </button>
      </div>
    </form>
  );
}
