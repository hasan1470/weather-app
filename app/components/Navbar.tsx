export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/20 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <h1 className="text-3xl font-bold text-white">
          Weather<span className="text-sky-400">Hub</span>
        </h1>

        <p className="text-gray-300 text-align-right">
         Live Weather
        </p>
      </div>
    </header>
  );
}