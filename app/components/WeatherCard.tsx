import { WeatherResponse } from "../types/weather";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
  
interface Props {
  weather: WeatherResponse;
  isFavorite: boolean;
  onFavorite: () => void;
}

export default function WeatherCard({ weather, isFavorite, onFavorite }: Props) {
  const icon = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`;

  return (
    <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-lg rounded-3xl bg-white/15 backdrop-blur-2xl border border-white/20 shadow-2xl p-8 text-white"
    >
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-3xl font-bold">
            {weather.name}
          </h2>

          <p className="text-gray-300">
            {weather.sys.country}
          </p>
        </div>

      <button
        onClick={onFavorite}
        className="cursor-pointer transition-transform hover:scale-110"
        aria-label="Toggle favorite"
      >
        <Star
          size={30}
          className={
            isFavorite
              ? "fill-yellow-400 text-yellow-400"
              : "text-white hover:text-yellow-400"
          }
        />
      </button>
      </div>

      <h1 className="text-7xl font-bold">
        {Math.round(weather.main.temp)}°
      </h1>

      <p className="capitalize text-xl text-gray-300 mt-2">
        {weather.weather[0].description}
      </p>

      <div className="grid grid-cols-2 gap-5 mt-10">

        <div className="bg-white/15 rounded-xl p-4">
          <p className="text-gray-300">Feels Like</p>
          <h3>{weather.main.feels_like}°C</h3>
        </div>

        <div className="bg-white/15 rounded-xl p-4">
          <p className="text-gray-300">Humidity</p>
          <h3>{weather.main.humidity}%</h3>
        </div>

        <div className="bg-white/15 rounded-xl p-4">
          <p className="text-gray-300">Wind</p>
          <h3>{weather.wind.speed} m/s</h3>
        </div>

        <div className="bg-white/15 rounded-xl p-4">
          <p className="text-gray-300">Pressure</p>
          <h3>{weather.main.pressure} hPa</h3>
        </div>

        <div className="bg-white/15 rounded-xl p-4">
          <p className="text-gray-300">Visibility</p>
          <h3>{weather.visibility / 1000} km</h3>
        </div>

        <div className="bg-white/15 rounded-xl p-4">
          <p className="text-gray-300">Clouds</p>
          <h3>{weather.clouds.all}%</h3>
        </div>

      </div>

    </motion.div>
  );
}