import { Coordinates, WeatherData } from '../types';

// API 1: REST Countries API (As requested in Spec Section 4)
// Purpose: "Find Location" - Get Lat/Lon
export const fetchCoordinates = async (cityName: string): Promise<Coordinates | null> => {
  try {
    // Note: REST Countries API primarily searches by Country or Capital.
    // For non-capital cities, this might fail, so we handle errors gracefully.
    const response = await fetch(`https://restcountries.com/v3.1/capital/${cityName}`);
    
    if (!response.ok) {
      console.warn(`REST Countries API failed for ${cityName}, falling back to predefined.`);
      return null;
    }

    const data = await response.json();
    if (data && data.length > 0 && data[0].latlng) {
      // Return the lat/lng from the first result
      return {
        lat: data[0].latlng[0],
        lon: data[0].latlng[1]
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching coordinates from REST Countries:", error);
    return null;
  }
};

// API 2: Open-Meteo API (As requested in Spec Section 4)
// Purpose: "Check Weather" - Get meteorological data
export const fetchWeather = async (lat: number, lon: number): Promise<WeatherData> => {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,precipitation_probability,rain,weather_code,wind_speed_10m,is_day&daily=sunset&timezone=auto&forecast_days=1`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to fetch weather data');
    }

    const data = await response.json();
    
    const current = data.current;
    const daily = data.daily;

    // Mapping API response to our UI requirements
    return {
      temperature: Math.round(current.temperature_2m),
      humidity: current.relative_humidity_2m,
      rainProbability: current.precipitation_probability || 0, // Fallback if API doesn't return prob directly in some regions
      windSpeed: current.wind_speed_10m,
      sunset: daily.sunset[0], // "2023-10-10T18:45"
      weatherCode: current.weather_code,
      isDay: current.is_day === 1
    };
  } catch (error) {
    console.error("Error fetching weather:", error);
    throw error;
  }
};
