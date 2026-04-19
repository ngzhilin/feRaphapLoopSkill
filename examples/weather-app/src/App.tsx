import { WeatherProvider } from './context/WeatherContext';
import { useWeather } from './context/WeatherContext';
import SearchBar from './components/SearchBar';
import CurrentWeatherCard from './components/CurrentWeatherCard';
import ForecastList from './components/ForecastList';
import GeoLocationButton from './components/GeoLocationButton';
import ErrorMessage from './components/ErrorMessage';

function WeatherApp() {
  const { state } = useWeather();

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-400 to-indigo-500 py-8 px-4"
    >
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold text-white text-center mb-8">
          Ralph Loop Weather App
        </h1>

        <SearchBar />
        <GeoLocationButton />

        {state.error && <ErrorMessage error={state.error} />}

        {state.loading && (
          <div className="text-center text-white mt-8">
            <p className="text-xl">Loading weather data...</p>
          </div>
        )}

        {!state.loading && state.currentWeather && (
          <div className="mt-8">
            <CurrentWeatherCard weather={state.currentWeather} />
            {state.forecast.length > 0 && <ForecastList forecast={state.forecast} />}
          </div>
        )}

        {!state.loading && !state.currentWeather && !state.error && (
          <div className="text-center text-white mt-12 opacity-80">
            <p className="text-xl">Search for a city or use your location to get started</p>
          </div>
        )}

        <footer className="mt-12 text-center text-white/70 text-sm">
          <p>Built with Ralph Loop • Data from OpenWeatherMap</p>
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <WeatherProvider>
      <WeatherApp />
    </WeatherProvider>
  );
}
