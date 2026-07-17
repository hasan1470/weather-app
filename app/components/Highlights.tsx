import {
  Droplets,
  Wind,
  Eye,
  Gauge,
  Thermometer,
  Cloud,
} from "lucide-react";

interface Props {
  humidity: number;
  pressure: number;
  wind: number;
  visibility: number;
  feelsLike: number;
  clouds: number;
}

export default function Highlights({
  humidity,
  pressure,
  wind,
  visibility,
  feelsLike,
  clouds,
}: Props) {
  const cards = [
    {
      title: "Humidity",
      value: `${humidity}%`,
      icon: Droplets,
    },
    {
      title: "Pressure",
      value: `${pressure} hPa`,
      icon: Gauge,
    },
    {
      title: "Wind",
      value: `${wind} m/s`,
      icon: Wind,
    },
    {
      title: "Visibility",
      value: `${visibility / 1000} km`,
      icon: Eye,
    },
    {
      title: "Feels Like",
      value: `${Math.round(feelsLike)}°`,
      icon: Thermometer,
    },
    {
      title: "Clouds",
      value: `${clouds}%`,
      icon: Cloud,
    },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-4">
        Today's Highlights
      </h2>

      <div className="grid grid-cols-2 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-5 text-white hover:bg-white/15 transition"
            >
              <Icon className="w-7 h-7 mb-4 text-sky-300" />

              <p className="text-gray-300">
                {card.title}
              </p>

              <h3 className="text-3xl font-bold mt-2">
                {card.value}
              </h3>
            </div>
          );
        })}
      </div>
    </div>
  );
}