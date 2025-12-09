import { City } from './types';

// Predefined list of cities as per spec (Section 1)
// We include a high-quality scenic image for "The Vibe" (Section 3)
export const PREDEFINED_CITIES: City[] = [
  {
    name: 'Seoul',
    countryCode: 'KR',
    image: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?q=80&w=1000&auto=format&fit=crop',
    defaultLat: 37.5665,
    defaultLon: 126.9780
  },
  {
    name: 'London',
    countryCode: 'GB',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=1000&auto=format&fit=crop',
    defaultLat: 51.5074,
    defaultLon: -0.1278
  },
  {
    name: 'Paris',
    countryCode: 'FR',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1000&auto=format&fit=crop',
    defaultLat: 48.8566,
    defaultLon: 2.3522
  },
  {
    name: 'Tokyo',
    countryCode: 'JP',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1000&auto=format&fit=crop',
    defaultLat: 35.6762,
    defaultLon: 139.6503
  },
  {
    name: 'New York',
    countryCode: 'US',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=1000&auto=format&fit=crop',
    defaultLat: 40.7128,
    defaultLon: -74.0060
  },
  {
    name: 'Sydney',
    countryCode: 'AU',
    image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=1000&auto=format&fit=crop',
    defaultLat: -33.8688,
    defaultLon: 151.2093
  },
  {
    name: 'Taipei',
    countryCode: 'TW',
    image: 'https://images.unsplash.com/photo-1552993873-0dd1110e025f?q=80&w=1000&auto=format&fit=crop',
    defaultLat: 25.0330,
    defaultLon: 121.5654
  }
];

// Open Meteo WMO Code interpretation
export const getWeatherDescription = (code: number): string => {
  if (code === 0) return 'Clear Sky';
  if (code >= 1 && code <= 3) return 'Partly Cloudy';
  if (code >= 45 && code <= 48) return 'Fog';
  if (code >= 51 && code <= 55) return 'Drizzle';
  if (code >= 61 && code <= 65) return 'Rain';
  if (code >= 71 && code <= 77) return 'Snow';
  if (code >= 80 && code <= 82) return 'Rain Showers';
  if (code >= 95 && code <= 99) return 'Thunderstorm';
  return 'Unknown';
};
