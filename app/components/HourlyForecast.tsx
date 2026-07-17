import { ForecastResponse } from "../types/weather";
import { motion } from "framer-motion";

interface Props {
  forecast: ForecastResponse;
}

export default function HourlyForecast({ forecast }: Props) {
  const hourly = forecast.list.slice(0, 8);

  return (
    <section className="w-full">
      <h2 className="text-2xl font-bold text-white mb-4">
        Next 24 Hours
      </h2>

      <div className="flex justify-between gap-4 overflow-x-auto pb-4 scrollbar-thin">
        {hourly.map((item) => (
            <motion.div
                key={item.dt}
                whileHover={{
                    scale: 1.05,
                }}
                transition={{
                    duration: 0.2,
                }}
                className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 text-center text-white"
            >
            <p className="text-sm">
              {new Date(item.dt * 1000).toLocaleTimeString([], {
                hour: "numeric",
                minute: "2-digit",
              })}
            </p>

            <img
              src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
              alt={item.weather[0].description}
              className="mx-auto"
            />

            <h3 className="text-2xl font-bold">
              {Math.round(item.main.temp)}°
            </h3>

            <p className="text-xs capitalize">
              {item.weather[0].description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}