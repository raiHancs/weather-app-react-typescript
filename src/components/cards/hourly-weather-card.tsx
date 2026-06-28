'use client';
import { 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudLightning, 
  Droplets, 
  Wind 
} from 'lucide-react';

interface HourlyData {
  time: string[];
  temperature_2m: number[];
  relative_humidity_2m: number[];
  apparent_temperature: number[];
  is_day: (0 | 1)[];
  precipitation: number[];
  weather_code: number[];
  cloud_cover: number[];
  pressure_msl: number[];
  wind_speed_10m: number[];
  wind_direction_10m: number[];
  visibility: number[];
  uv_index: number[];
}

// Helper to get weather configurations
const getWeatherConfig = (code: number, isDay: number) => {
  if (code <= 1) {
    return {
      text: "Clear",
      icon: <Sun className={`h-6 w-6 ${isDay ? 'text-amber-400' : 'text-slate-400'}`} />
    };
  }
  if (code <= 3) {
    return {
      text: "Cloudy",
      icon: <Cloud className="h-6 w-6 text-slate-300" />
    };
  }
  if (code >= 95) {
    return {
      text: "Stormy",
      icon: <CloudLightning className="h-6 w-6 text-purple-400" />
    };
  }
  return {
    text: "Rainy",
    icon: <CloudRain className="h-6 w-6 text-blue-400" />
  };
};

export default function HourlyWeatherCard({ hourly, units = { temp: '°C', speed: 'km/h' } }: { hourly: HourlyData, units?: { temp: string, speed: string } }) {
  // Safe bounds check: safely slice the first 24 hours of data to show a full day forecast
  const hoursToShow = hourly.time.slice(0, 24);

  return (
    <div className="relative w-full max-w-xl bg-linear-to-br from-slate-900 to-slate-800
     text-white rounded-2xl p-6 shadow-2xl border border-slate-700/50">
    <div className="absolute top-[-2px] left-[-2px] w-[70%] h-[70%] border-t-4 border-l-4 border-blue-400 rounded-tl-[16px] pointer-events-none
       
       /* ::before (ওপরের ডানদিকের গোলক) */
       before:content-[''] before:absolute before:top-[-4px] before:right-0 before:w-[4px] before:h-[4px] 
       before:bg-blue-400 before:rounded-full before:translate-x-1/2
       
       /* ::after (নিচের বামদিকের গোলক) */
       after:content-[''] after:absolute after:bottom-0 after:left-[-4px] after:w-[4px] after:h-[4px] 
       after:bg-blue-400 after:rounded-full after:translate-y-1/2">
  </div>
  <div className="absolute bottom-[-2px] right-[-2px] w-[70%] h-[70%] border-b-4 border-r-4 border-blue-400 rounded-br-[16px] pointer-events-none
       
       /* ::before (ওপরের ডানদিকের গোলক) */
       before:content-[''] before:absolute before:top-[-2.5px] before:right-[-1.6px] before:w-[4px] before:h-[4px] 
       before:bg-blue-400 before:rounded-full before:translate-x-1/2
       
       /* ::after (নিচের বামদিকের গোলক) */
       after:content-[''] after:absolute after:bottom-[-2px] after:left-[-2.2px] after:w-[4px] after:h-[4px] 
       after:bg-blue-400 after:rounded-full after:translate-y-1/2">
  </div>
      {/* Header */}
      <div className="mb-4">
        <h3 className="text-xl font-bold tracking-tight text-slate-100">Hourly Forecast</h3>
        <p className="text-xs text-slate-400 font-medium">Next 24 hours</p>
      </div>

      {/* Horizontal Scrollable Row Container */}
      <div className="flex space-x-4 overflow-x-auto pb-4 pt-2 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
        {hoursToShow.map((timeString, index) => {
          const temp = Math.round(hourly.temperature_2m[index]);
          const weatherCode = hourly.weather_code[index];
          const isDay = hourly.is_day[index];
          const precipitation = hourly.precipitation[index];
          const windSpeed = hourly.wind_speed_10m[index];
          const weather = getWeatherConfig(weatherCode, isDay);

          // Format time (e.g., "03:00 PM" or "11:00 AM")
          const timeLabel = new Date(timeString).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          });

          return (
            <div 
              key={timeString} 
              className="flex flex-col items-center bg-slate-800/50 border border-slate-700/40 rounded-xl p-4 min-w-[90px] text-center hover:bg-slate-800/80 transition-colors group"
            >
              {/* Time */}
              <span className="text-xs font-semibold text-slate-400 mb-2 group-hover:text-slate-200 transition-colors">
                {timeLabel}
              </span>

              {/* Weather Icon */}
              <div className="my-2 p-1.5 bg-slate-900/40 rounded-lg border border-slate-700/30">
                {weather.icon}
              </div>

              {/* Temperature */}
              <span className="text-lg font-bold tracking-tight mt-1">
                {temp}{units.temp}
              </span>

              {/* Optional Micro-stats bottom row */}
              <div className="mt-3 flex flex-col space-y-1 w-full text-[10px] font-medium text-slate-400">
                {/* Rain Probability Display */}
                {precipitation > 0 ? (
                  <div className="flex items-center justify-center space-x-0.5 text-blue-400 font-semibold">
                    <Droplets className="h-3 w-3" />
                    <span>{precipitation}mm</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-0.5 text-slate-500">
                    <Wind className="h-3 w-3" />
                    <span>{Math.round(windSpeed)}{units.speed}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}