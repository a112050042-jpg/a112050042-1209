import React, { useState } from 'react';
import { ChevronDown, MapPin } from 'lucide-react';
import { City } from '../types';
import { NeumorphicBox } from './NeumorphicButton';

interface HeaderProps {
  cities: City[];
  selectedCity: City;
  onSelectCity: (city: City) => void;
}

export const Header: React.FC<HeaderProps> = ({ cities, selectedCity, onSelectCity }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleSelect = (city: City) => {
    onSelectCity(city);
    setIsOpen(false);
  };

  return (
    <div className="w-full flex justify-between items-center mb-8 relative z-50">
      {/* App Title */}
      <h1 className="text-2xl font-black text-gray-700 tracking-wider">WEATHER</h1>

      {/* City Selector (Dropdown) */}
      <div className="relative">
        <NeumorphicBox 
          onClick={toggleDropdown}
          className="flex items-center gap-3 px-5 py-3 cursor-pointer hover:scale-[1.02] active:scale-95"
        >
          <MapPin size={18} className="text-neu-dark" />
          <span className="font-bold text-gray-600 w-24 truncate text-center">{selectedCity.name}</span>
          <ChevronDown size={18} className={`text-neu-dark transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </NeumorphicBox>

        {/* Dropdown Menu */}
        {isOpen && (
          <div className="absolute top-full right-0 mt-4 w-48 p-2 rounded-2xl bg-neu-base shadow-neu-flat z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {cities.map((city) => (
              <div
                key={city.name}
                onClick={() => handleSelect(city)}
                className={`
                  cursor-pointer px-4 py-3 rounded-xl mb-2 last:mb-0 transition-all font-semibold
                  ${city.name === selectedCity.name 
                    ? 'shadow-neu-pressed text-blue-500' 
                    : 'text-gray-500 hover:text-gray-700 hover:shadow-neu-flat'}
                `}
              >
                {city.name}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
