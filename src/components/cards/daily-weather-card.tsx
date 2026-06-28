'use client';

import { CloudRain, Sun } from "lucide-react";
import { type WeatherResponse } from "../../schema/weather-schema";


interface DailyWeatherCardProps {
    daily: WeatherResponse['daily'];
    units: {
        temp: string;
    };
}

// WMO Weather Conditions for Daily Forecast
const getWeatherConfig = (code: number) => {
    if (code <= 1) {
        return { text: "Clear Sky", icon: <Sun className="h-8 w-8 text-amber-500" /> };
    }
    if (code <= 3) {
        return { text: "Partly Cloudy", icon: <CloudRain className="h-8 w-8 text-gray-400" /> };
    }
    if (code >= 50 && code <= 67) {
        return { text: "Drizzle", icon: <CloudRain className="h-8 w-8 text-blue-400" /> };
    }
    return { text: "Weather", icon: <CloudRain className="h-8 w-8 text-gray-400" /> };
};

export default function DailyWeatherCard({ daily, units = { temp: '°C'} }: DailyWeatherCardProps) {
    
    const dayToShow = daily.time.slice(1);
    return(
            
        <div className="w-[450px] flex flex-col gap-3 bg-linear-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-6 shadow-2xl border border-slate-700/50  justify-start overflow-y-auto max-h-[calc(98vh)] scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
            <h3 className="text-xl font-bold tracking-tight text-white mb-1">Daily Forecast</h3>
        {dayToShow.map((day, index) => { 
                const weather = getWeatherConfig(daily.weather_code[index]);
        
                // Format date to human-readable string (e.g., "Monday, Jun 24")
                const dateObj = new Date(day);
                const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'long' });
                const monthName = dateObj.toLocaleDateString('en-US', { month: 'short' });
                const dayNum = dateObj.getDate();


            return (
            <div className="w-full max-w-md bg-linear-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-6 shadow-2xl border border-slate-700/50">
                {/* Header */}
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h3 className="text-xl font-bold tracking-tight text-white mb-1">{dayName}</h3>
                        <p className="text-sm text-blue-200">{monthName} {dayNum}</p>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl border border-white/30">
                        {weather.icon}
                    </div>
                </div>

                {/* Temperature Range */}
                <div className="mb-8">
                    <div className="flex items-baseline space-x-3">
                        <span className="text-5xl font-extrabold tracking-tighter text-white">
                            {Math.round(daily.temperature_2m_max[index])}
                            <span className="text-3xl font-light">{units.temp}</span>
                        </span>
                        <span className="text-xl text-blue-200 font-medium">
                            / {Math.round(daily.temperature_2m_min[index])}{units.temp}
                        </span>
                    </div>
                </div>


                {/* Additional Details */}
                <div className="grid grid-cols-2 gap-4 text-xs text-center">
                    <div className="flex flex-col space-y-1 p-2 bg-white/10 rounded-lg backdrop-blur-sm border border-white/20">
                        <span className="text-blue-200">High</span>
                        <span className="font-bold">{Math.round(daily.temperature_2m_max[index])}{units.temp}</span>
                    </div>
                    <div className="flex flex-col space-y-1 p-2 bg-white/10 rounded-lg backdrop-blur-sm border border-white/20">
                        <span className="text-blue-200">Low</span>
                        <span className="font-bold">{Math.round(daily.temperature_2m_min[index])}{units.temp}</span>
                    </div>
                </div>
            </div>
        );
            })
        }
        </div>
        
    )   

    
}
