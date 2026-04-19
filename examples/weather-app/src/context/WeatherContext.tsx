import { createContext, useContext, useState, ReactNode } from 'react';
import { WeatherState } from '../types/weather';
import { fetchWeatherByCity, fetchWeatherByCoords, fetchForecastByCoords, handleApiError } from '../services/weatherApi';

interface WeatherContextType {
  state: WeatherState;
  searchByCity: (city: string) => Promise<void>;
  getWeatherByLocation: () => Promise<void>;
}

const WeatherContext = createContext<WeatherContextType | undefined>(undefined);

export function WeatherProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<WeatherState>({
    currentWeather: null,
    forecast: [],
    loading: false,
    error: null
  });

  const searchByCity = async (city: string): Promise<void> => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const weather = await fetchWeatherByCity(city);
      const forecast = await fetchForecastByCoords(
        weather.coord?.lat || 0,
        weather.coord?.lon || 0
      );
      setState({
        currentWeather: weather,
        forecast,
        loading: false,
        error: null
      });
    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: handleApiError(error)
      }));
    }
  };

  const getWeatherByLocation = async (): Promise<void> => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));

      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });

      const { latitude, longitude } = position.coords;
      const weather = await fetchWeatherByCoords(latitude, longitude);
      const forecast = await fetchForecastByCoords(latitude, longitude);

      setState({
        currentWeather: weather,
        forecast,
        loading: false,
        error: null
      });
    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: handleApiError(error)
      }));
    }
  };

  return (
    <WeatherContext.Provider value={{ state, searchByCity, getWeatherByLocation }}>
      {children}
    </WeatherContext.Provider>
  );
}

export function useWeather(): WeatherContextType {
  const context = useContext(WeatherContext);
  if (context === undefined) {
    throw new Error('useWeather must be used within a WeatherProvider');
  }
  return context;
}
