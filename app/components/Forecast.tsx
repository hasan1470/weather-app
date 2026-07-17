import { ForecastResponse } from "../types/weather";
import { motion } from "framer-motion";

interface Props {
  forecast: ForecastResponse;
}

export default function Forecast({ forecast }: Props) {
  const daily = forecast.list.filter((_, index) => index % 8 === 0);

  return (
    <div className="w-full mt-10">
      <h2 className="text-2xl font-bold text-white mb-5">
        5-Day Forecast
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {daily.slice(0, 5).map((day) => (
        <motion.div
            key={day.dt}
            whileHover={{
                scale: 1.05,
            }}
            transition={{
                duration: 0.2,
            }}
            className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 text-center text-white"
        >
            <p>
              {new Date(day.dt * 1000).toLocaleDateString("en-US", {
                weekday: "short",
              })}
            </p>

            <img
              src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
              alt=""
              className="mx-auto"
            />

            <p className="text-2xl font-bold">
              {Math.round(day.main.temp)}°
            </p>

            <p className="text-sm capitalize">
              {day.weather[0].description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}