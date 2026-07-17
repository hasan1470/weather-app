export function getWeatherBackground(
  weather: string,
  icon: string
) {
  const isNight = icon.endsWith("n");

  if (isNight) {
    return "bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950";
  }

  switch (weather.toLowerCase()) {
    case "clear":
      return "bg-gradient-to-br from-sky-300 via-sky-500 to-blue-700";

    case "clouds":
      return "bg-gradient-to-br from-slate-400 via-slate-600 to-slate-800";

    case "rain":
    case "drizzle":
      return "bg-gradient-to-br from-blue-700 via-slate-800 to-slate-950";

    case "thunderstorm":
      return "bg-gradient-to-br from-purple-900 via-slate-900 to-black";

    case "snow":
      return "bg-gradient-to-br from-sky-100 via-slate-200 to-slate-500";

    case "mist":
    case "fog":
    case "haze":
      return "bg-gradient-to-br from-gray-400 via-slate-500 to-slate-700";

    default:
      return "bg-gradient-to-br from-slate-900 via-sky-900 to-blue-950";
  }
}