
import { useEffect, useState } from "react";

const STORAGE_KEY = "companyos-companies";

export function useManagedCompanies(initialCompanies) {
  const [managedCompanies, setManagedCompanies] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (managedCompanies !== null) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(managedCompanies)
      );
    }
  }, [managedCompanies]);

  const companies = managedCompanies ?? initialCompanies;

  return {
    companies,
    setManagedCompanies,
  };
}
