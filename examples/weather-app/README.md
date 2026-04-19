# Ralph Loop Weather App Demo

A complete weather application built using the Ralph Loop workflow.

## Features

- Search weather by city name
- Automatic location detection
- Current weather with temperature, humidity, wind
- 5-day forecast
- Responsive design with Tailwind CSS
- Error handling for API issues

## Getting Started

### 1. Get an API key

Get a free API key from [OpenWeatherMap](https://openweathermap.org/api).

### 2. Configure

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Edit `.env` and add your API key:

```
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

### 3. Install dependencies

```bash
npm install
npm run dev
```

### 4. Open in browser

Open http://localhost:5173

## Built With

- React 18 + TypeScript + Vite
- Tailwind CSS
- OpenWeatherMap API
- Ralph Loop workflow
