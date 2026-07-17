import axios from "axios";
import { WeatherResponse, ForecastResponse, AirQualityResponse } from "../types/weather";


const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;

export async function getWeather(city: string) {
  try {
    const response = await axios.get<WeatherResponse>(
      "https://api.openweathermap.org/data/2.5/weather",
      {
        params: {
          q: city,
          appid: API_KEY,
          units: "metric",
        },
      }
    );

    return response.data;
  } catch (error: any) {
    console.log(error.response?.status);
    console.log(error.response?.data);
    throw error;
  }
}

export async function getWeatherByCoords(lat: number, lon: number) {
  const response = await axios.get<WeatherResponse>(
    "https://api.openweathermap.org/data/2.5/weather",
    {
      params: {
        lat,
        lon,
        appid: API_KEY,
        units: "metric",
      },
    }
  );

  return response.data;
}

export async function getForecast(city: string) {
  const response = await axios.get<ForecastResponse>(
    "https://api.openweathermap.org/data/2.5/forecast",
    {
      params: {
        q: city,
        appid: API_KEY,
        units: "metric",
      },
    }
  );

  return response.data;
}
export async function getAirQuality(
  lat: number,
  lon: number
) {
  const response =
    await axios.get<AirQualityResponse>(
      "https://api.openweathermap.org/data/2.5/air_pollution",
      {
        params: {
          lat,
          lon,
          appid: API_KEY,
        },
      }
    );

  return response.data;
}