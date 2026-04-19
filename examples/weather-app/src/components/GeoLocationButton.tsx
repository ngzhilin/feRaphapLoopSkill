import { useWeather } from '../context/WeatherContext';

export default function GeoLocationButton() {
  const { getWeatherByLocation, state } = useWeather();

  return (
    <button
      onClick={getWeatherByLocation}
      disabled={state.loading}
      className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed mx-auto mt-4 transition-colors"
    >
      <span>📍</span>
      <span>{state.loading ? 'Loading...' : 'Use My Location'}</span>
    </button>
  );
}
