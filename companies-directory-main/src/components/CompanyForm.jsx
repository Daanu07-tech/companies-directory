
import { useEffect, useState } from "react";

function CompanyForm({ initialData, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    name: "",
    industry: "",
    location: "",
    description: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || "",
        industry: initialData.industry || "",
        location: initialData.location || "",
        description: initialData.description || "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Company name is required.";
    }

    if (!formData.industry.trim()) {
      newErrors.industry = "Industry is required.";
    }

    if (!formData.location.trim()) {
      newErrors.location = "Location is required.";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    onSave({
      ...formData,
      name: formData.name.trim(),
      industry: formData.industry.trim(),
      location: formData.location.trim(),
      description: formData.description.trim(),
    });
  };

  return (
    <form className="company-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="company-name">Company name</label>
        <input
          id="company-name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter company name"
        />
        {errors.name && <small>{errors.name}</small>}
      </div>

      <div className="form-group">
        <label htmlFor="company-industry">Industry</label>
        <input
          id="company-industry"
          name="industry"
          value={formData.industry}
          onChange={handleChange}
          placeholder="e.g. Technology"
        />
        {errors.industry && <small>{errors.industry}</small>}
      </div>

      <div className="form-group">
        <label htmlFor="company-location">Location</label>
        <input
          id="company-location"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="e.g. Bangalore"
        />
        {errors.location && <small>{errors.location}</small>}
      </div>

      <div className="form-group">
        <label htmlFor="company-description">Description</label>
        <textarea
          id="company-description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe the company..."
          rows={4}
        />
        {errors.description && <small>{errors.description}</small>}
      </div>

      <div className="form-actions">
        <button type="button" onClick={onCancel}>
          Cancel
        </button>

        <button type="submit">
          {initialData ? "Save Changes" : "Add Company"}
        </button>
      </div>
    </form>
  );
}

export default CompanyForm;
