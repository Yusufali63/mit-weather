
import axios from "axios";

// Open-Meteo API URL
const API_URL = "https://api.open-meteo.com/v1/forecast";

// List of 20 major cities with their coordinates
export const cities = [
  { name: "Kathmandu", country: "Nepal", latitude: 27.7172, longitude: 85.3240 },
  { name: "New Delhi", country: "India", latitude: 28.6139, longitude: 77.2090 },
  { name: "Mumbai", country: "India", latitude: 19.0760, longitude: 72.8777 },
  { name: "London", country: "United Kingdom", latitude: 51.5072, longitude: -0.1276 },
  { name: "New York", country: "USA", latitude: 40.7128, longitude: -74.0060 },
  { name: "Tokyo", country: "Japan", latitude: 35.6762, longitude: 139.6503 },
  { name: "Paris", country: "France", latitude: 48.8566, longitude: 2.3522 },
  { name: "Dubai", country: "UAE", latitude: 25.2048, longitude: 55.2708 },
  { name: "Sydney", country: "Australia", latitude: -33.8688, longitude: 151.2093 },
  { name: "Singapore", country: "Singapore", latitude: 1.3521, longitude: 103.8198 },
  { name: "Toronto", country: "Canada", latitude: 43.6532, longitude: -79.3832 },
  { name: "Berlin", country: "Germany", latitude: 52.5200, longitude: 13.4050 },
  { name: "Rome", country: "Italy", latitude: 41.9028, longitude: 12.4964 },
  { name: "Bangkok", country: "Thailand", latitude: 13.7563, longitude: 100.5018 },
  { name: "Seoul", country: "South Korea", latitude: 37.5665, longitude: 126.9780 },
  { name: "Beijing", country: "China", latitude: 39.9042, longitude: 116.4074 },
  { name: "Istanbul", country: "Turkey", latitude: 41.0082, longitude: 28.9784 },
  { name: "Moscow", country: "Russia", latitude: 55.7558, longitude: 37.6173 },
  { name: "Cairo", country: "Egypt", latitude: 30.0444, longitude: 31.2357 },
  { name: "Los Angeles", country: "USA", latitude: 34.0522, longitude: -118.2437 }
];

// Convert weather codes into readable weather conditions
export function getWeatherCondition(code) {
  const conditions = {
    0: "Clear Sky",
    1: "Mainly Clear",
    2: "Partly Cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Fog",
    51: "Light Drizzle",
    53: "Drizzle",
    55: "Heavy Drizzle",
    61: "Light Rain",
    63: "Rain",
    65: "Heavy Rain",
    71: "Light Snow",
    73: "Snow",
    75: "Heavy Snow",
    80: "Rain Showers",
    81: "Rain Showers",
    82: "Heavy Rain Showers",
    95: "Thunderstorm",
    96: "Thunderstorm with Hail",
    99: "Heavy Thunderstorm"
  };

  return conditions[code] || "Unknown Conditions";
}

// Fetch current weather information for the selected city
export async function getWeather(cityName, unit = "celsius") {

  // Find the selected city from our city list
  const selectedCity = cities.find(
    (city) => city.name === cityName
  );

  if (!selectedCity) {
    throw new Error("City not found");
  }

  // Set the temperature unit
  const temperatureUnit =
    unit === "fahrenheit" ? "fahrenheit" : "celsius";

  // Send a request to Open-Meteo using Axios
  const response = await axios.get(API_URL, {
    params: {
      latitude: selectedCity.latitude,
      longitude: selectedCity.longitude,
      current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m",
      temperature_unit: temperatureUnit,
      wind_speed_unit: "kmh",
      timezone: "auto"
    }
  });

  // Get the current weather data from the API response
  const data = response.data.current;

  // Return the weather information needed by the Home page
  return {
    city: selectedCity.name,
    country: selectedCity.country,
    temperature: data.temperature_2m,
    feelsLike: data.apparent_temperature,
    humidity: data.relative_humidity_2m,
    windSpeed: data.wind_speed_10m,
    precipitation: data.precipitation,
    condition: getWeatherCondition(data.weather_code),
    isDay: data.is_day,
    observedAt: data.time
  };
}
