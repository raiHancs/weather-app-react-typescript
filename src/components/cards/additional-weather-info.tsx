import type { WeatherResponse } from '@/schema/weather-schema'
import Card from './card';

type Props = {
    hourly: WeatherResponse["hourly"];
    daily: WeatherResponse["daily"];
    units: WeatherResponse["hourly_units"];
    
}


function formatDate(data: string | number) {
    if(data == null || typeof data == "number") return data
    const dateObj = new Date(data)
    console.log(dateObj)
    if(isNaN(dateObj.getTime())) return undefined
    return dateObj.toLocaleTimeString([], {hour: "2-digit", minute: "2-digit", timeZoneName: 'shortOffset'})
}

function AdditionalWeatherInfo({hourly, daily, units}: Props) {
    const neededFields = [
        {key: "precipitation", label: "Precipitation", value: hourly.precipitation[0], unit: units.precipitation},
        {key: "cloud_cover", label: "Cloud Cover", value: hourly.cloud_cover[0], unit: "%"},
        {key: "wind_speed_10m", label: "Wind Speed", value: hourly.wind_speed_10m[0], unit: units.wind_speed_10m},
        {key: "sunrise", label: "Sunrise", value: daily.sunrise[0], unit: ""},
        {key: "sunset", label: "Sunset", value: daily.sunset[0], unit: ""},    
    ]
    console.log(neededFields);
  return (
    <>
    <Card title='Additional Weather info' >
        <div className='w-full flex flex-col gap-2'>
            
            {
                neededFields.map((field) => {
                    return (
                        <div key={field.key} className='flex justify-between px-3'>
                            <span>{field.label} : </span>
                            <span>{formatDate(field.value) ? formatDate(field.value) : 'N/A'} {field.unit}</span>
                        </div>
                    )
                })
            }

        </div>
    </Card>
    </>
  )
}

export default AdditionalWeatherInfo