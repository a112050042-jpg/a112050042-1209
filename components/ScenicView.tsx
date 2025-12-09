import React from 'react';
import { City } from '../types';
import { NeumorphicBox } from './NeumorphicButton';

interface Props {
  city: City;
  loading: boolean;
}

export const ScenicView: React.FC<Props> = ({ city, loading }) => {
  return (
    <div className="w-full">
      <h3 className="text-gray-500 font-bold mb-4 ml-2 uppercase text-xs tracking-widest">Atmosphere</h3>
      <NeumorphicBox className="p-2 h-64 overflow-hidden relative group">
        
        {/* Loading State Overlay */}
        {loading && (
          <div className="absolute inset-0 z-20 bg-neu-base animate-pulse flex items-center justify-center">
            <span className="text-gray-400 font-semibold">Traveling to {city.name}...</span>
          </div>
        )}

        {/* Image Container */}
        <div className="w-full h-full rounded-xl overflow-hidden relative">
            <img 
                src={city.image} 
                alt={`${city.name} scenery`}
                className={`
                    w-full h-full object-cover transition-all duration-1000 transform
                    ${loading ? 'scale-110 blur-sm' : 'scale-100 blur-0 group-hover:scale-105'}
                `}
            />
            
            {/* Gradient Overlay for text visibility if needed */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />

            {/* City Label on Image */}
            <div className="absolute bottom-4 left-4 text-white">
                <p className="text-xs font-medium opacity-80 uppercase tracking-widest">Live View</p>
                <p className="text-xl font-bold">{city.name}</p>
            </div>
        </div>
      </NeumorphicBox>
    </div>
  );
};
