
function parseCSV(text) {
  const rows = [];
  let row = [];
  let value = "";
  let insideQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === '"' && insideQuotes && nextChar === '"') {
      value += '"';
      i++;
    } else if (char === '"') {
      insideQuotes = !insideQuotes;
    } else if (char === "," && !insideQuotes) {
      row.push(value);
      value = "";
    } else if ((char === "\n" || char === "\r") && !insideQuotes) {
      if (char === "\r" && nextChar === "\n") i++;

      row.push(value);
      if (row.some((cell) => cell.trim() !== "")) {
        rows.push(row);
      }

      row = [];
      value = "";
    } else {
      value += char;
    }
  }

  if (insideQuotes) {
    throw new Error("Invalid CSV: unclosed quotation mark.");
  }

  row.push(value);

  if (row.some((cell) => cell.trim() !== "")) {
    rows.push(row);
  }

  return rows;
}

export function importCompaniesFromCSV(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const text = event.target.result.replace(/^\uFEFF/, "");
        const rows = parseCSV(text);

        if (rows.length < 2) {
          throw new Error("CSV file contains no company records.");
        }

        const headers = rows[0].map((header) => header.trim());

        const requiredHeaders = [
          "Company Name",
          "Industry",
          "Location",
          "Description",
        ];

        const missingHeaders = requiredHeaders.filter(
          (header) => !headers.includes(header)
        );

        if (missingHeaders.length > 0) {
          throw new Error(
            `Missing required columns: ${missingHeaders.join(", ")}`
          );
        }

        const companies = rows.slice(1).map((values, index) => {
          if (values.length !== headers.length) {
            throw new Error(
              `Incorrect number of columns on row ${index + 2}.`
            );
          }

          const company = {};

          headers.forEach((header, columnIndex) => {
            company[header] = values[columnIndex].trim();
          });

          if (
            !company["Company Name"] ||
            !company.Industry ||
            !company.Location
          ) {
            throw new Error(
              `Required company details missing on row ${index + 2}.`
            );
          }

          return {
            name: company["Company Name"],
            industry: company.Industry,
            location: company.Location,
            description: company.Description || "",
          };
        });

        resolve(companies);
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => {
      reject(new Error("Unable to read CSV file."));
    };

    reader.readAsText(file);
  });
}
