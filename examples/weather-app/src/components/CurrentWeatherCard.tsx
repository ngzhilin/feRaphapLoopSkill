import { CurrentWeather as CurrentWeatherType } from '../types/weather';
import { getWeatherIconUrl } from '../services/weatherApi';

interface CurrentWeatherCardProps {
  weather: CurrentWeatherType;
}

export default function CurrentWeatherCard({ weather }: CurrentWeatherCardProps) {
  const condition = weather.weather[0];

  return (
    <div className="bg-white/90 backdrop-blur rounded-xl shadow-lg p-6 max-w-md mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">
            {weather.name}, {weather.country}
          </h2>
          <p className="text-gray-600 capitalize">{condition.description}</p>
        </div>
        {condition && (
          <img
            src={getWeatherIconUrl(condition.icon)}
            alt={condition.description}
            className="w-16 h-16"
          />
        )}
      </div>

      <div className="mt-4">
        <div className="text-5xl font-bold text-gray-900">
          {Math.round(weather.temp)}°C
        </div>
        <p className="text-gray-600">Feels like {Math.round(weather.feels_like)}°C</p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="flex items-center gap-2">
          <span className="text-gray-600">Humidity:</span>
          <span className="font-semibold">{weather.humidity}%</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gray-600">Wind:</span>
          <span className="font-semibold">{Math.round(weather.wind_speed * 3.6)} km/h</span>
        </div>
      </div>
    </div>
  );
}
