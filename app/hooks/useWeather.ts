"use client";

import { useEffect, useState } from "react";
import {
  getWeather,
  getWeatherByCoords,
  getForecast,
  getAirQuality,
} from "../lib/weather";

import {
  WeatherResponse,
  ForecastResponse,
} from "../types/weather";

export default function useWeather() {
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [forecast, setForecast] = useState<ForecastResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [aqi, setAqi] = useState<number | null>(null);

  const searchCity = async (city: string) => {
    try {
      setLoading(true);
      setError("");

      const weatherData = await getWeather(city);
      const forecastData = await getForecast(city);
      const air = await getAirQuality(
        weatherData.coord.lat,
        weatherData.coord.lon
        );

      setAqi(air.list[0].main.aqi);
      setWeather(weatherData);
      setForecast(forecastData);
    } catch {
      setError("City not found.");
    } finally {
      setLoading(false);
    }
  };

  const loadCurrentLocation = () => {
    if (!navigator.geolocation) {
      searchCity("Dhaka");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          setLoading(true);

          const weatherData = await getWeatherByCoords(
            position.coords.latitude,
            position.coords.longitude
          );

          const forecastData = await getForecast(weatherData.name);
          const air = await getAirQuality(weatherData.coord.lat, weatherData.coord.lon);

          setAqi(air.list[0].main.aqi);
          setWeather(weatherData);
          setForecast(forecastData);
        } catch {
          searchCity("Dhaka");
        } finally {
          setLoading(false);
        }
      },
      () => {
        searchCity("Dhaka");
      }
    );
  };

  useEffect(() => {
    loadCurrentLocation();
  }, []);

  return {
    weather,
    forecast,
    aqi,
    loading,
    error,
    searchCity,
    loadCurrentLocation,
  };
}