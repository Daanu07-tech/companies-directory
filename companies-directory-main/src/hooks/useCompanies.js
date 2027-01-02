import { useCallback, useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

export function useCompanies() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadCompanies = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("companies")
        .select("*")
        .order("created_at", { ascending: true });

      if (error) {
        throw error;
      }

      setCompanies(data || []);
    } catch (err) {
      console.error("Company loading error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCompanies();
  }, [loadCompanies]);

  return {
    companies,
    loading,
    error,
    reloadCompanies: loadCompanies,
  };
}