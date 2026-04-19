import { ForecastItem } from '../types/weather';
import { getWeatherIconUrl, formatDate } from '../services/weatherApi';

interface ForecastListProps {
  forecast: ForecastItem[];
}

export default function ForecastList({ forecast }: ForecastListProps) {
  return (
    <div className="mt-6">
      <h3 className="text-xl font-semibold text-white mb-4">5-Day Forecast</h3>
      <div className="grid grid-cols-5 gap-2">
        {forecast.map((item) => (
          <div
            key={item.dt}
            className="bg-white/90 backdrop-blur rounded-lg p-3 text-center shadow"
          >
            <p className="text-sm font-medium text-gray-600">{formatDate(item.dt)}</p>
            <img
              src={getWeatherIconUrl(item.weather[0].icon)}
              alt={item.weather[0].description}
              className="w-10 h-10 mx-auto my-2"
            />
            <p className="font-bold text-gray-800">{Math.round(item.temp.max)}°</p>
            <p className="text-xs text-gray-500">{Math.round(item.temp.min)}°</p>
          </div>
        ))}
      </div>
    </div>
  );
}
