import React, { useEffect, useState } from 'react';
import { PREDEFINED_CITIES } from './constants';
import { City, WeatherData } from './types';
import { fetchCoordinates, fetchWeather } from './services/weatherService';
import { Header } from './components/Header';
import { WeatherInfoCard } from './components/WeatherInfoCard';
import { ScenicView } from './components/ScenicView';

const App: React.FC = () => {
  // Spec Step 1: Opening (Default State)
  // Spec Step 2: Selection
  const [selectedCity, setSelectedCity] = useState<City>(PREDEFINED_CITIES[0]);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Spec Step 3: Data Fetching
  const loadCityData = async (city: City) => {
    setLoading(true);
    setError(null);

    try {
      // Data Action 1: Get Coordinates
      // Try API first as per spec, fallback to hardcoded defaults
      let lat = city.defaultLat;
      let lon = city.defaultLon;

      const apiCoords = await fetchCoordinates(city.name);
      
      if (apiCoords) {
         lat = apiCoords.lat;
         lon = apiCoords.lon;
      }

      if (lat === undefined || lon === undefined) {
        throw new Error("Could not determine coordinates.");
      }

      // Data Action 2: Get Weather
      const data = await fetchWeather(lat, lon);
      
      // Artificial delay for smooth UX transition (visual feedback)
      await new Promise(resolve => setTimeout(resolve, 600));

      setWeatherData(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load weather data.");
    } finally {
      setLoading(false);
    }
  };

  // Initial Load & On Selection Change
  useEffect(() => {
    loadCityData(selectedCity);
  }, [selectedCity]);

  return (
    <div className="min-h-screen bg-neu-base text-gray-700 font-sans flex items-center justify-center p-4 sm:p-8">
      
      {/* Main Container - Mobile First, restricted width on Desktop */}
      <div className="w-full max-w-md flex flex-col items-center">
        
        {/* Section 1: Header & Control */}
        <Header 
          cities={PREDEFINED_CITIES} 
          selectedCity={selectedCity} 
          onSelectCity={setSelectedCity} 
        />

        {/* Error Message */}
        {error && (
          <div className="w-full p-4 mb-4 text-red-500 bg-red-100 rounded-xl border border-red-200 text-center text-sm">
            {error}
          </div>
        )}

        {/* Section 2: Weather Info Card */}
        <WeatherInfoCard 
          data={weatherData} 
          city={selectedCity} 
          loading={loading} 
        />

        {/* Section 3: Scenic Visual */}
        <ScenicView 
          city={selectedCity} 
          loading={loading} 
        />

        {/* Footer / Credits */}
        <div className="mt-8 text-center text-gray-400 text-xs">
          <p>Powered by Open-Meteo & REST Countries</p>
        </div>

      </div>
    </div>
  );
};

export default App;
