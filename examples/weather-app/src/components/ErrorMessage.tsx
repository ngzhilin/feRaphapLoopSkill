import { WeatherError } from '../types/weather';

interface ErrorMessageProps {
  error: WeatherError;
}

export default function ErrorMessage({ error }: ErrorMessageProps) {
  return (
    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg max-w-md mx-auto mt-4">
      <strong className="font-bold">Error:</strong>
      <span className="block sm:inline"> {error.message}</span>
    </div>
  );
}
