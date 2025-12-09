import React from 'react';
import { Cloud, CloudRain, Sun, Wind, Droplets, Sunset, Snowflake, CloudLightning, Moon } from 'lucide-react';
import { WeatherData, City } from '../types';
import { NeumorphicBox } from './NeumorphicButton';
import { getWeatherDescription } from '../constants';

interface Props {
  data: WeatherData | null;
  city: City;
  loading: boolean;
}

export const WeatherInfoCard: React.FC<Props> = ({ data, city, loading }) => {
  
  // Icon Mapping Helper
  const renderWeatherIcon = (code: number, isDay: boolean) => {
    const size = 64;
    const className = "text-gray-600 drop-shadow-lg";

    if (loading) return <div className="animate-pulse w-16 h-16 bg-gray-300 rounded-full" />;

    // Simple mapping based on WMO codes
    if (code === 0) return isDay ? <Sun size={size} className="text-amber-500" /> : <Moon size={size} className="text-slate-500" />;
    if (code <= 3) return <Cloud size={size} className={className} />;
    if (code >= 51 && code <= 67) return <CloudRain size={size} className="text-blue-400" />;
    if (code >= 71 && code <= 77) return <Snowflake size={size} className="text-cyan-200" />;
    if (code >= 95) return <CloudLightning size={size} className="text-purple-500" />;
    
    return <Sun size={size} className={className} />;
  };

  const formatTime = (isoString: string) => {
    if (!isoString) return '--:--';
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <NeumorphicBox className="w-full p-8 mb-8 flex flex-col items-center justify-between">
      
      {/* Top Part: Icon, City, Big Temp */}
      <div className="flex flex-col items-center justify-center w-full mb-8 space-y-4">
        
        {/* Weather Icon Box */}
        <div className="w-32 h-32 rounded-full bg-neu-base shadow-neu-pressed flex items-center justify-center mb-2">
          {data ? renderWeatherIcon(data.weatherCode, data.isDay) : <div className="animate-pulse w-16 h-16 bg-gray-300 rounded-full" />}
        </div>

        {/* City Name */}
        <h2 className="text-3xl font-bold text-gray-700">{city.name}</h2>
        
        {/* Description */}
        <span className="text-gray-400 font-medium">
            {data ? getWeatherDescription(data.weatherCode) : 'Loading...'}
        </span>

        {/* Temperature */}
        <div className="relative">
          <span className="text-8xl font-black text-gray-700 tracking-tighter">
            {data ? data.temperature : '--'}
          </span>
          <span className="absolute top-2 -right-6 text-4xl text-gray-400">°</span>
        </div>
      </div>

      {/* Metrics Row (Rain, Humidity, Wind/Sunset) */}
      <div className="w-full grid grid-cols-3 gap-4">
        {/* Metric 1: Rain */}
        <div className="flex flex-col items-center">
            <NeumorphicBox inset className="p-3 mb-2 rounded-full text-blue-400">
                <CloudRain size={20} />
            </NeumorphicBox>
            <span className="font-bold text-gray-600">{data ? `${data.rainProbability}%` : '--'}</span>
            <span className="text-xs text-gray-400 font-semibold">Rain</span>
        </div>

        {/* Metric 2: Humidity */}
        <div className="flex flex-col items-center">
            <NeumorphicBox inset className="p-3 mb-2 rounded-full text-cyan-500">
                <Droplets size={20} />
            </NeumorphicBox>
            <span className="font-bold text-gray-600">{data ? `${data.humidity}%` : '--'}</span>
            <span className="text-xs text-gray-400 font-semibold">Humidity</span>
        </div>

        {/* Metric 3: Sunset (or Wind if preferred, Spec mentions Wind/Sunset) */}
        <div className="flex flex-col items-center">
            <NeumorphicBox inset className="p-3 mb-2 rounded-full text-orange-400">
                <Sunset size={20} />
            </NeumorphicBox>
            <span className="font-bold text-gray-600 text-sm mt-1">{data ? formatTime(data.sunset) : '--'}</span>
            <span className="text-xs text-gray-400 font-semibold">Sunset</span>
        </div>
      </div>
    </NeumorphicBox>
  );
};
