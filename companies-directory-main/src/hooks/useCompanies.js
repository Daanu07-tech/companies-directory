
import { useCallback, useEffect, useState } from "react";
import { getCompanies } from "../services/companyService";

export function useCompanies() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadCompanies = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getCompanies();
      setCompanies(data);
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

