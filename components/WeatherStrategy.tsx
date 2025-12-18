import React, { useEffect, useState } from 'react';
import { fetchTrackWeather } from '../services/api';
import { WeatherData } from '../types';
import { CloudRain, Sun, Wind, Cloud, Droplets, Thermometer, ArrowDown, Wifi } from 'lucide-react';

interface WeatherStrategyProps {
  lat: string;
  long: string;
  raceDate: string;
}

const WeatherStrategy: React.FC<WeatherStrategyProps> = ({ lat, long }) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getWeather = async () => {
      setLoading(true);
      const data = await fetchTrackWeather(lat, long);
      setWeather(data);
      setLoading(false);
    };
    getWeather();
  }, [lat, long]);

  if (loading) return (
      <div className="bg-f1-dark rounded-xl border border-f1-gray/50 p-6 h-full flex items-center justify-center">
          <div className="animate-spin h-8 w-8 border-2 border-f1-red border-t-transparent rounded-full"></div>
      </div>
  );

  if (!weather) return (
    <div className="bg-f1-dark rounded-xl border border-f1-gray/50 p-6 h-full text-gray-400">
        Weather data unavailable.
    </div>
  );

  const isRainy = weather.precipitation_prob > 60 || (weather.condition_code >= 51 && weather.condition_code <= 67) || (weather.condition_code >= 80);
  const isSunny = weather.condition_code <= 2;
  
  const trackTemp = weather.temperature + (isSunny ? 15 : isRainy ? 0 : 8);
  const airDensity = (1.225 * (288.15 / (weather.temperature + 273.15))).toFixed(3); 

  return (
    <div className="bg-gradient-to-br from-f1-dark to-blue-900/10 backdrop-blur-sm rounded-xl border border-f1-gray/50 p-6 shadow-xl h-full flex flex-col relative overflow-hidden">
       {/* Decorative Corner */}
       <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/5 -translate-y-8 translate-x-8 rotate-45"></div>
      
      <div className="flex items-center justify-between mb-6 border-b border-f1-gray/30 pb-4">
         <div className="flex items-center">
            <div className="bg-blue-500/10 p-2 rounded mr-3">
                <Cloud className="text-blue-400" size={20} />
            </div>
            <div>
                <h3 className="text-lg font-bold text-white leading-none">Conditions</h3>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest">Local Met Office</span>
            </div>
         </div>
        <div className="flex items-center text-xs text-green-500 space-x-1">
            <Wifi size={14} />
            <span className="uppercase tracking-widest">Live</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center">
        <div className="flex items-center justify-center space-x-8 mb-8">
            <div className="text-center relative">
                {isRainy ? <CloudRain size={48} className="text-blue-400 mx-auto mb-2 drop-shadow-[0_0_10px_rgba(96,165,250,0.5)]" /> : <Sun size={48} className="text-yellow-400 mx-auto mb-2 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]" />}
                <div className="text-4xl font-bold text-white tracking-tighter">{weather.temperature}°</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap">Ambient</div>
            </div>
            
            <div className="w-px h-16 bg-gradient-to-b from-transparent via-gray-600 to-transparent"></div>

             <div className="text-center relative">
                <Thermometer size={48} className="text-f1-red mx-auto mb-2 drop-shadow-[0_0_10px_rgba(255,24,1,0.3)]" />
                <div className="text-4xl font-bold text-white tracking-tighter">{trackTemp}°</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap">Track Temp</div>
            </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="bg-f1-gray/10 p-3 rounded border border-f1-gray/30 flex justify-between items-center">
                <span className="text-xs text-gray-400 uppercase">Precip</span>
                <span className={`font-mono font-bold ${weather.precipitation_prob > 50 ? 'text-blue-400' : 'text-gray-300'}`}>{weather.precipitation_prob}%</span>
            </div>
            <div className="bg-f1-gray/10 p-3 rounded border border-f1-gray/30 flex justify-between items-center">
                <span className="text-xs text-gray-400 uppercase">Wind</span>
                <span className="font-mono font-bold text-white">{weather.wind_speed} <span className="text-[10px] text-gray-500 font-sans">km/h</span></span>
            </div>
             <div className="bg-f1-gray/10 p-3 rounded border border-f1-gray/30 flex justify-between items-center col-span-2">
                <span className="text-xs text-gray-400 flex items-center"><ArrowDown size={12} className="mr-1"/> Air Density</span>
                <span className="font-mono font-bold text-yellow-400">{airDensity} <span className="text-[10px] text-gray-500 font-sans">kg/m³</span></span>
            </div>
        </div>

        <div className={`p-4 rounded-lg border flex items-center relative overflow-hidden ${isRainy ? 'bg-blue-900/20 border-blue-500/30' : 'bg-f1-gray/10 border-f1-gray/30'}`}>
            <div className={`absolute left-0 top-0 bottom-0 w-1 ${isRainy ? 'bg-blue-500' : 'bg-f1-red'}`}></div>
            <div className={`w-12 h-12 rounded-full border-4 mr-4 flex-shrink-0 flex items-center justify-center font-bold text-xs ${isRainy ? 'border-green-500 bg-gray-800 text-green-500' : 'border-red-500 bg-gray-800 text-red-500 shadow-[0_0_10px_rgba(239,68,68,0.2)]'}`}>
                {isRainy ? 'W' : 'S'}
            </div>
            <div>
                <div className="text-[10px] uppercase text-gray-400 font-bold mb-0.5 tracking-widest">Strategy Call</div>
                <div className="text-white font-bold text-lg leading-none mb-1">{isRainy ? 'INTERMEDIATE' : 'SOFT C5'}</div>
                <div className="text-[10px] text-gray-500 leading-tight">
                    {isRainy ? 'Track wet. Crossover @ 115% dry time.' : `Surface grip optimal. Thermal degradation ${trackTemp > 40 ? 'High' : 'Low'}.`}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherStrategy;