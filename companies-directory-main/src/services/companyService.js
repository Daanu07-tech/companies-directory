
const API_URL = "/companies.json";

export async function getCompanies() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Unable to load company data.");
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("Invalid company data format.");
  }

  return data;
}
