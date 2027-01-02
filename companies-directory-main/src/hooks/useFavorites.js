import { useCallback, useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useAuth } from "../context/AuthContext";

export function useFavorites() {
  const { user } = useAuth();

  const [favorites, setFavorites] = useState([]);

  const loadFavorites = useCallback(async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from("favorites")
      .select("company_id")
      .eq("user_id", user.id);

    if (error) {
      console.error("Favorites loading error:", error);
      return;
    }

    setFavorites(data.map((item) => item.company_id));
  }, [user]);

  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  const toggleFavorite = async (companyId) => {
    const alreadyFavorite = favorites.includes(companyId);

    if (alreadyFavorite) {
      const { error } = await supabase
        .from("favorites")
        .delete()
        .eq("user_id", user.id)
        .eq("company_id", companyId);

      if (error) {
        alert(`Unable to remove favourite: ${error.message}`);
        return;
      }

      setFavorites((current) =>
        current.filter((id) => id !== companyId)
      );
    } else {
      const { error } = await supabase
        .from("favorites")
        .insert({
          user_id: user.id,
          company_id: companyId,
        });

      if (error) {
        alert(`Unable to add favourite: ${error.message}`);
        return;
      }

      setFavorites((current) => [...current, companyId]);
    }
  };

  const isFavorite = (companyId) =>
    favorites.includes(companyId);

  const removeFavorite = async (companyId) => {
    const { error } = await supabase
      .from("favorites")
      .delete()
      .eq("user_id", user.id)
      .eq("company_id", companyId);

    if (error) {
      console.error("Favorite removal error:", error);
      return;
    }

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