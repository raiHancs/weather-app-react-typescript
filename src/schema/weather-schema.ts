import { z } from "zod";

// --- Units Schemas ---
const currentUnitsSchema = z.object({
  time: z.string(),
  interval: z.string(),
  temperature_2m: z.string(),
  relative_humidity_2m: z.string(),
  apparent_temperature: z.string(),
  is_day: z.string(),
  precipitation: z.string(),
  weather_code: z.string(),
  cloud_cover: z.string(),
  pressure_msl: z.string(),
  wind_speed_10m: z.string(),
  wind_direction_10m: z.string(),
  visibility: z.string(),
  uv_index: z.string(),
});

const hourlyUnitsSchema = z.object({
  time: z.string(),
  temperature_2m: z.string(),
  relative_humidity_2m: z.string(),
  apparent_temperature: z.string(),
  is_day: z.string(),
  precipitation: z.string(),
  weather_code: z.string(),
  cloud_cover: z.string(),
  pressure_msl: z.string(),
  wind_speed_10m: z.string(),
  wind_direction_10m: z.string(),
  visibility: z.string(),
  uv_index: z.string(),
});

const dailyUnitsSchema = z.object({
  time: z.string(),
  temperature_2m_max: z.string(),
  temperature_2m_min: z.string(),
  sunrise: z.string(),
  sunset: z.string(),
  weather_code: z.string(),
});

// --- Data Schemas ---
const currentDataSchema = z.object({
  time: z.string(), // ISO8601 string
  interval: z.number().int(),
  temperature_2m: z.number(),
  relative_humidity_2m: z.number(),
  apparent_temperature: z.number(),
  is_day: z.union([z.literal(0), z.literal(1)]), // 0 for night, 1 for day
  precipitation: z.number(),
  weather_code: z.number().int(),
  cloud_cover: z.number(),
  pressure_msl: z.number(),
  wind_speed_10m: z.number(),
  wind_direction_10m: z.number(),
  visibility: z.number(),
  uv_index: z.number(),
});

const hourlyDataSchema = z.object({
  time: z.array(z.string()),
  temperature_2m: z.array(z.number()),
  relative_humidity_2m: z.array(z.number()),
  apparent_temperature: z.array(z.number()),
  is_day: z.array(z.union([z.literal(0), z.literal(1)])),
  precipitation: z.array(z.number()),
  weather_code: z.array(z.number().int()),
  cloud_cover: z.array(z.number()),
  pressure_msl: z.array(z.number()),
  wind_speed_10m: z.array(z.number()),
  wind_direction_10m: z.array(z.number()),
  visibility: z.array(z.number()),
  uv_index: z.array(z.number()),
});

const dailyDataSchema = z.object({
  time: z.array(z.string()),
  temperature_2m_max: z.array(z.number()),
  temperature_2m_min: z.array(z.number()),
  sunrise: z.array(z.string()),
  sunset: z.array(z.string()),
  weather_code: z.array(z.number().int()),
});

// --- Root Weather Schema ---
export const weatherResponseSchema = z.object({
  latitude: z.number(),
  longitude: z.number(),
  generationtime_ms: z.number(),
  utc_offset_seconds: z.number().int(),
  timezone: z.string(),
  timezone_abbreviation: z.string(),
  elevation: z.number(),
  current_units: currentUnitsSchema,
  current: currentDataSchema,
  hourly_units: hourlyUnitsSchema,
  hourly: hourlyDataSchema,
  daily_units: dailyUnitsSchema,
  daily: dailyDataSchema,
});

// Infer the TypeScript type from the schema
export type WeatherResponse = z.infer<typeof weatherResponseSchema>;