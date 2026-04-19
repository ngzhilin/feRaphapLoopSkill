export interface WeatherCondition {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface CurrentWeather {
  dt: number;
  temp: number;
  feels_like: number;
  humidity: number;
  wind_speed: number;
  weather: WeatherCondition[];
  name: string;
  country: string;
  coord?: {
    lat: number;
    lon: number;
  };
}

export interface ForecastItem {
  dt: number;
  temp: {
    day: number;
    min: number;
    max: number;
  };
  weather: WeatherCondition[];
}

export interface ForecastData {
  list: ForecastItem[];
}

export interface WeatherError {
  message: string;
  code: number;
}

export interface WeatherState {
  currentWeather: CurrentWeather | null;
  forecast: ForecastItem[];
  loading: boolean;
  error: WeatherError | null;
}

export interface SearchHistoryItem {
  city: string;
  timestamp: number;
}
