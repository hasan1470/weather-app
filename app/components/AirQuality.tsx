interface Props {
  aqi: number;
}

export default function AirQuality({
  aqi,
}: Props) {
  const labels = [
    "",
    "Good",
    "Fair",
    "Moderate",
    "Poor",
    "Very Poor",
  ];

  const colors = [
    "",
    "bg-green-500",
    "bg-lime-500",
    "bg-yellow-500",
    "bg-orange-500",
    "bg-red-500",
  ];

  return (
    <div className="rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 p-6 text-white mt-8">

      <h2 className="text-2xl font-bold mb-5">
        Air Quality
      </h2>

      <div
        className={`rounded-xl p-6 text-center ${colors[aqi]}`}
      >
        <h1 className="text-5xl font-bold">
          {aqi}
        </h1>

        <p className="mt-2 text-lg">
          {labels[aqi]}
        </p>
      </div>
    </div>
  );
}