import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useAuth } from "../context/AuthContext";

export function useManagedCompanies(initialCompanies) {
  const { user } = useAuth();

  const [managedCompanies, setManagedCompanies] = useState([]);

  useEffect(() => {
    setManagedCompanies(initialCompanies || []);
  }, [initialCompanies]);

  const addCompany = async (formData) => {
    const { data, error } = await supabase
      .from("companies")
      .insert({
        ...formData,
        user_id: user.id,
      })
      .select()
      .single();

    if (error) throw error;

    setManagedCompanies((prev) => [...prev, data]);
    return data;
  };

  const updateCompany = async (id, formData) => {
    const { data, error } = await supabase
      .from("companies")
      .update(formData)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;

    setManagedCompanies((prev) =>
      prev.map((company) =>
        company.id === id ? data : company
      )
    );

    return data;
  };

  const deleteCompany = async (id) => {
    const { error } = await supabase
      .from("companies")
      .delete()
      .eq("id", id);

    if (error) throw error;

    setManagedCompanies((prev) =>
      prev.filter((company) => company.id !== id)
    );
  };

  const addCompanies = async (companies) => {
    const rows = companies.map((company) => ({
      name: company.name,
      location: company.location,
      industry: company.industry,
      description: company.description,
      user_id: user.id,
    }));

    const { data, error } = await supabase
      .from("companies")
      .insert(rows)
      .select();

    if (error) throw error;

    setManagedCompanies((prev) => [...prev, ...data]);
    return data;
  };

  return {
    companies: managedCompanies,
    addCompany,
    updateCompany,
    deleteCompany,
    addCompanies,
  };
}