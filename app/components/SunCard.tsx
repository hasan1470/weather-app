import { Sunrise, Sunset } from "lucide-react";

interface Props {
  sunrise: number;
  sunset: number;
}

export default function SunCard({
  sunrise,
  sunset,
}: Props) {
  const formatTime = (time: number) =>
    new Date(time * 1000).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

  const daylightMinutes = Math.floor((sunset - sunrise) / 60);
  const hours = Math.floor(daylightMinutes / 60);
  const minutes = daylightMinutes % 60;

  return (
    <div className="rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 p-6 text-white mt-8">

      <h2 className="text-2xl font-bold mb-6">
        Sun Information
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="rounded-2xl bg-white/10 p-5">

          <Sunrise
            size={42}
            className="text-yellow-300 mb-3"
          />

          <p className="text-gray-300">
            Sunrise
          </p>

          <h3 className="text-3xl font-bold">
            {formatTime(sunrise)}
          </h3>

        </div>

        <div className="rounded-2xl bg-white/10 p-5">

          <Sunset
            size={42}
            className="text-orange-400 mb-3"
          />

          <p className="text-gray-300">
            Sunset
          </p>

          <h3 className="text-3xl font-bold">
            {formatTime(sunset)}
          </h3>

        </div>

      </div>

      <div className="mt-6 rounded-xl bg-white/5 p-4">

        <p className="text-gray-300">
          Day Length
        </p>

        <h2 className="text-2xl font-bold mt-2">
          {hours}h {minutes}m
        </h2>

      </div>

    </div>
  );
}