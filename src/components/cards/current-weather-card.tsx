'use client';
import { 
  Sun, 
  Droplets, 
  Wind, 
  Eye, 
  Gauge, 
  Cloud, 
  CloudRain 
} from 'lucide-react';
import type { WeatherResponse } from '../../schema/weather-schema';

// Mapping WMO codes to human-readable text and icons
const getWeatherStatus = (code: number) => {
  if (code <= 1) return { text: "Clear Sky", icon: <Sun className="h-10 w-10 text-amber-500" /> };
  if (code <= 3) return { text: "Partly Cloudy", icon: <Cloud className="h-10 w-10 text-gray-400" /> };
  if (code >= 50 && code <= 67) return { text: "Drizzle", icon: <CloudRain className="h-10 w-10 text-blue-400" /> };
  return { text: "Weather", icon: <Cloud className="h-10 w-10 text-gray-400" /> };
};

export default function CurrentWeatherCard({ data }: { data: WeatherResponse }) {
  const { current, current_units } = data;
  const weather = getWeatherStatus(current.weather_code);

  // Quick formatting for date string
  const formattedTime = new Date(current.time).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="relative w-full max-w-md bg-linear-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-6 shadow-2xl border border-slate-700/50">
      
    <svg className="absolute inset-[-2px] w-[calc(100%+4px)] h-[calc(100%+4px)] pointer-events-none">
      <rect
        x="2" 
        y="2" 
        width="calc(100% - 4px)" 
        height="calc(100% - 4px)"
        rx="16" /* এটি কার্ডের rounded-2xl-এর সাথে বর্ডারকে মেলাবে */
        fill="none"
        stroke="#60A5FA" /* Tailwind-এর blue-400 কালার */
        strokeWidth="4"
        strokeLinecap="round" /* এই একটি লাইনই আপনার আগের before/after-এর গোল মাথার কাজ করবে! */
        pathLength="100"
        strokeDasharray="35 65" /* ২০% অংশ জুড়ে লাইন থাকবে, আর ৩০% ফাঁকা থাকবে */
        className="animate-moving-line-1"
      />
    </svg>

    <svg className="absolute inset-[-2px] w-[calc(100%+4px)] h-[calc(100%+4px)] pointer-events-none">
      <rect
        x="2" 
        y="2" 
        width="calc(100% - 4px)" 
        height="calc(100% - 4px)"
        rx="16" /* এটি কার্ডের rounded-2xl-এর সাথে বর্ডারকে মেলাবে */
        fill="none"
        stroke="#60A5FA" /* Tailwind-এর blue-400 কালার */
        strokeWidth="4"
        strokeLinecap="round" /* এই একটি লাইনই আপনার আগের before/after-এর গোল মাথার কাজ করবে! */
        pathLength="100"
        strokeDasharray="35 65" /* ২০% অংশ জুড়ে লাইন থাকবে, আর ৩০% ফাঁকা থাকবে */
        className="animate-moving-line-2"
      />
    </svg>

      {/* Top Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-xl font-bold tracking-tight text-slate-100">Current Weather</h3>
          <p className="text-xs text-slate-400 font-medium">Last updated at {formattedTime}</p>
        </div>
        <div className="bg-slate-800/80 p-2 rounded-xl border border-slate-700">
          {weather.icon}
        </div>
      </div>

      {/* Hero Temperature Section */}
      <div className="flex items-baseline space-x-2 mb-6">
        <span className="text-6xl font-extrabold tracking-tighter">
          {Math.round(current.temperature_2m)}
          <span className="text-3xl font-light text-slate-400">{current_units.temperature_2m}</span>
        </span>
        <div className="text-sm text-slate-400 font-medium ml-2">
          Feels like <span className="text-slate-200 font-semibold">{current.apparent_temperature}{current_units.apparent_temperature}</span>
        </div>
      </div>

      <div className="border-t border-slate-700/50 my-4" />

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Humidity */}
        <div className="flex items-center space-x-3 bg-slate-800/40 p-3 rounded-xl border border-slate-700/30">
          <Droplets className="h-5 w-5 text-blue-400 shrink-0" />
          <div>
            <p className="text-xs text-slate-400 font-medium">Humidity</p>
            <p className="text-sm font-semibold">{current.relative_humidity_2m}{current_units.relative_humidity_2m}</p>
          </div>
        </div>

        {/* Wind Speed */}
        <div className="flex items-center space-x-3 bg-slate-800/40 p-3 rounded-xl border border-slate-700/30">
          <Wind className="h-5 w-5 text-teal-400 shrink-0" />
          <div>
            <p className="text-xs text-slate-400 font-medium">Wind</p>
            <p className="text-sm font-semibold">{current.wind_speed_10m} {current_units.wind_speed_10m}</p>
          </div>
        </div>

        {/* Pressure */}
        <div className="flex items-center space-x-3 bg-slate-800/40 p-3 rounded-xl border border-slate-700/30">
          <Gauge className="h-5 w-5 text-purple-400 shrink-0" />
          <div>
            <p className="text-xs text-slate-400 font-medium">Pressure</p>
            <p className="text-sm font-semibold">{current.pressure_msl} {current_units.pressure_msl}</p>
          </div>
        </div>

        {/* UV Index */}
        <div className="flex items-center space-x-3 bg-slate-800/40 p-3 rounded-xl border border-slate-700/30">
          <Sun className="h-5 w-5 text-amber-400 shrink-0" />
          <div>
            <p className="text-xs text-slate-400 font-medium">UV Index</p>
            <p className="text-sm font-semibold">{current.uv_index}</p>
          </div>
        </div>

        {/* Cloud Cover */}
        <div className="flex items-center space-x-3 bg-slate-800/40 p-3 rounded-xl border border-slate-700/30">
          <Cloud className="h-5 w-5 text-sky-400 shrink-0" />
          <div>
            <p className="text-xs text-slate-400 font-medium">Cloud Cover</p>
            <p className="text-sm font-semibold">{current.cloud_cover}{current_units.cloud_cover}</p>
          </div>
        </div>

        {/* Visibility */}
        <div className="flex items-center space-x-3 bg-slate-800/40 p-3 rounded-xl border border-slate-700/30">
          <Eye className="h-5 w-5 text-indigo-400 shrink-0" />
          <div>
            <p className="text-xs text-slate-400 font-medium">Visibility</p>
            <p className="text-sm font-semibold">{(current.visibility / 1000).toFixed(1)} km</p>
          </div>
        </div>
      </div>
    </div>
  );
}