"use client";

import { useEffect, useState } from "react";

export default function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("favorites");

    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

    function toggleFavorite(city: string) {
    if (favorites.includes(city)) {
        setFavorites(favorites.filter((c) => c !== city));
    } else {
        setFavorites([...favorites, city]);
    }
    }

  function removeFavorite(city: string) {
    setFavorites(
      favorites.filter((c) => c !== city)
    );
  }

  return {
    favorites,
    toggleFavorite,
    removeFavorite,
  };
}