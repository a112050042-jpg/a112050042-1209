export interface City {
  name: string;
  countryCode: string; // Used for REST Countries API fallback or search
  defaultLat?: number;
  defaultLon?: number;
  image: string;
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  rainProbability: number;
  windSpeed: number;
  sunset: string; // ISO string
  weatherCode: number;
  isDay: boolean;
}

export interface Coordinates {
  lat: number;
  lon: number;
}
