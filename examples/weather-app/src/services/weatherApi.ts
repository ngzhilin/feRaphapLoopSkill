import { CurrentWeather, ForecastData, ForecastItem, WeatherError } from '../types/weather';

const BASE_URL = 'https://api.openweathermap.org/data/2.5';

function getApiKey(): string {
  return import.meta.env.VITE_OPENWEATHER_API_KEY || '';
}

export async function fetchWeatherByCity(city: string): Promise<CurrentWeather> {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('OpenWeather API key not configured. Please set VITE_OPENWEATHER_API_KEY in .env');
  }

  const response = await fetch(
    `${BASE_URL}/weather?q=${city}&units=metric&appid=${apiKey}`
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to fetch weather');
  }

  const data = await response.json();
  return {
    dt: data.dt,
    temp: data.main.temp,
    feels_like: data.main.feels_like,
    humidity: data.main.humidity,
    wind_speed: data.wind.speed,
    weather: data.weather,
    name: data.name,
    country: data.sys.country,
    coord: data.coord
  };
}

export async function fetchWeatherByCoords(
  lat: number,
  lon: number
): Promise<CurrentWeather> {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('OpenWeather API key not configured. Please set VITE_OPENWEATHER_API_KEY in .env');
  }

  const response = await fetch(
    `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to fetch weather');
  }

  const data = await response.json();
  return {
    dt: data.dt,
    temp: data.main.temp,
    feels_like: data.main.feels_like,
    humidity: data.main.humidity,
    wind_speed: data.wind.speed,
    weather: data.weather,
    name: data.name,
    country: data.sys.country,
    coord: data.coord
  };
}

export async function fetchForecastByCoords(
  lat: number,
  lon: number
): Promise<ForecastItem[]> {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('OpenWeather API key not configured. Please set VITE_OPENWEATHER_API_KEY in .env');
  }

  const response = await fetch(
    `${BASE_URL}/forecast/daily?lat=${lat}&lon=${lon}&cnt=5&units=metric&appid=${apiKey}`
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to fetch forecast');
  }

  const data: ForecastData = await response.json();
  return data.list;
}

export function handleApiError(error: unknown): WeatherError {
  if (error instanceof Error) {
    return {
      message: error.message,
      code: 500
    };
  }
  return {
    message: 'An unknown error occurred',
    code: 500
  };
}

export function getWeatherIconUrl(iconCode: string): string {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });
}
