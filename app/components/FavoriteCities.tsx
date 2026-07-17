interface Props {
  favorites: string[];
  onSelect: (city: string) => void;
  onRemove: (city: string) => void;
}

export default function FavoriteCities({
  favorites,
  onSelect,
  onRemove,
}: Props) {
  return (
    <div className="rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 p-6 text-white mt-8">
      <h2 className="text-2xl font-bold mb-4">
        Favorite Cities
      </h2>

      {favorites.length === 0 ? (
        <p className="text-gray-300">
          No favorite cities yet.
        </p>
      ) : (
        <div className="space-y-3">
          {favorites.map((city) => (
            <div
              key={city}
              className="flex justify-between items-center rounded-xl bg-white/10 p-3"
            >
              <button
                onClick={() => onSelect(city)}
                className="hover:text-sky-300"
              >
                {city}
              </button>

              <button
                onClick={() => onRemove(city)}
                className="text-red-400 hover:text-red-300"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}