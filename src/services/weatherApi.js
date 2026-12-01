
const cities = {
  Kathmandu: {
    latitude: 27.7172,
    longitude: 85.3240,
  },
  London: {
    latitude: 51.5072,
    longitude: -0.1276,
  },
  Tokyo: {
    latitude: 35.6762,
    longitude: 139.6503,
  },
  "New York": {
    latitude: 40.7128,
    longitude: -74.0060,
  },
  Sydney: {
    latitude: -33.8688,
    longitude: 151.2093,
  },
};

export async function getWeather(city) {
  const location = cities[city];

  if (!location) {
    throw new Error("City not found");
  }

  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch weather data");
  }

  const data = await response.json();

  return {
    temperature: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m,
    weatherCode: data.current.weather_code,
    windSpeed: data.current.wind_speed_10m,
  };
}
