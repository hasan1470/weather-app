"use client";

import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Forecast from "./components/Forecast";
import Loader from "./components/Loader";
import Highlights from "./components/Highlights";
import HourlyForecast from "./components/HourlyForecast";
import FadeIn from "./components/FadeIn";
import { getWeatherBackground } from "./utils/weatherBackground";
import SunCard from "./components/SunCard";
import AirQuality from "./components/AirQuality";
import useFavorites from "./hooks/useFavorites";
import FavoriteCities from "./components/FavoriteCities";

import useWeather from "./hooks/useWeather";

export default function Home() {
  const { favorites, toggleFavorite, removeFavorite } = useFavorites();
  const {
    weather,
    forecast,
    loading,
    error,
    aqi,
    searchCity,
  } = useWeather();

  if (loading) return <Loader />;

  const background =
  weather
    ? getWeatherBackground(
        weather.weather[0].main,
        weather.weather[0].icon
      )
    : "bg-gradient-to-br from-slate-900 via-sky-900 to-blue-950";

  return (
    <main className={`min-h-screen transition-all duration-700 ${background}`}>
      <div className="min-h-screen bg-black/20">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        <FadeIn>
            <SearchBar onSearch={searchCity} />
        </FadeIn>

        {weather && (
            <FadeIn delay={0.2}>
                <div className="grid lg:grid-cols-2 gap-8">
                    <WeatherCard
                      weather={weather}
                      isFavorite={favorites.includes(weather.name)}
                      onFavorite={() => toggleFavorite(weather.name)}
                    />
                    <Highlights
                        humidity={weather.main.humidity}
                        pressure={weather.main.pressure}
                        wind={weather.wind.speed}
                        visibility={weather.visibility}
                        feelsLike={weather.main.feels_like}
                        clouds={weather.clouds.all}
                    />
                </div>
                  <FavoriteCities
                      favorites={favorites}
                      onSelect={searchCity}
                      onRemove={removeFavorite}
                    />
                  <SunCard
                    sunrise={weather.sys.sunrise}
                    sunset={weather.sys.sunset}
                  />
                  {aqi && <AirQuality aqi={aqi} />}
            </FadeIn>
        )}

        {forecast && (
            <FadeIn delay={0.4}>
                <HourlyForecast forecast={forecast} />
            </FadeIn>
        )}

        {forecast && (
            <FadeIn delay={0.6}>
                <Forecast forecast={forecast} />
            </FadeIn>
        )}
      </div>
      </div>
    </main>
  );
}