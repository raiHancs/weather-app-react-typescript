import { useQuery } from "@tanstack/react-query";
import { getWeather } from "./action";
import Card from "./components/cards/card";
import CurrentWeatherCard from "./components/cards/current-weather-card";
import HourlyWeatherCard from "./components/cards/hourly-weather-card";
import DailyWeatherCard from "./components/cards/daily-weather-card";
import AdditionalWeatherInfo from "./components/cards/additional-weather-info";

function App() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["weather"],
    queryFn: () => getWeather({ lat: 24, lon: 90, }),
  });

  if (isLoading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p>Error: {error.message}</p>;
  }

  //console.log(JSON.stringify(data));
  return (
    <>
      {isLoading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}
      <div className="flex w-full items-start justify-center space-x-4 rounded-xl border-t-4 border-red-900 bg-white p-10 my-10 shadow-lg">
        <div className="space-y-8">
          <Card title="Current Weather">
            <CurrentWeatherCard data={data} />
          </Card>
          <Card title="Hourly Weather">
            <HourlyWeatherCard hourly={data.hourly} units={{ temp: data.hourly_units.temperature_2m, speed: data.hourly_units.wind_speed_10m }} />
          </Card>
          <AdditionalWeatherInfo hourly={data.hourly} daily={data.daily} units={data.hourly_units} />
        </div>

        <div>
          <Card title="Daily Weather">
          <DailyWeatherCard daily={data.daily} units={{ temp: data.daily_units.temperature_2m_max}} />
        </Card>
        </div>
      </div>
    </>
  );
}

export default App;
