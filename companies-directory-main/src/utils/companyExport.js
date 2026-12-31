export function exportCompaniesToCSV(companies) {
  if (!companies || companies.length === 0) {
    alert("No companies available to export.");
    return;
  }

  const headers = [
    "ID",
    "Company Name",
    "Industry",
    "Location",
    "Description",
  ];

  const rows = companies.map((company) => [
    company.id,
    company.name,
    company.industry,
    company.location,
    company.description,
  ]);

  const escapeCSV = (value) => {
    const text = String(value ?? "");
    return `"${text.replace(/"/g, '""')}"`;
  };

  const csvContent = [
    headers.map(escapeCSV).join(","),
    ...rows.map((row) => row.map(escapeCSV).join(",")),
  ].join("\n");

  const blob = new Blob(["\uFEFF" + csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "companyos-companies.csv";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}