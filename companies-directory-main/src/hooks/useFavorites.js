  import { useEffect, useState } from "react";

  const STORAGE_KEY = "companyos-favorites";

  export function useFavorites() {
    const [favorites, setFavorites] = useState(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
      } catch {
        return [];
      }
    });

    useEffect(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    }, [favorites]);

    const toggleFavorite = (companyId) => {
      setFavorites((current) =>
        current.includes(companyId)
          ? current.filter((id) => id !== companyId)
          : [...current, companyId]
      );
    };

    const isFavorite = (companyId) => favorites.includes(companyId);
    const removeFavorite = (companyId) => {
    setFavorites((current) =>
      current.filter((id) => id !== companyId)
    );
  };

    return {
      favorites,
      favoriteCount: favorites.length,
      toggleFavorite,
      isFavorite,
      removeFavorite,
    };
  }
