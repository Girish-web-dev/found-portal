import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { itemsApi } from "../api/index.js";

const categories = ["Electronics", "Books", "ID Cards", "Accessories", "Others"];
const locations = [
  "Library",
  "Computer Lab",
  "Cafeteria",
  "Auditorium",
  "Hostel",
  "Academic Block A",
  "Academic Block B",
  "Sports Complex",
  "Main Gate",
  "Parking Area",
  "Security Office",
  "Design Studio",
  "Other",
];

const ReportItemPage = ({ mode }) => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    category: categories[0],
    description: "",
    date: "",
    location: locations[0],
    locationDetail: "",
    storageLocation: mode === "found" ? "Security Office" : "",
    contactPreference: "email",
    image: null,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      setError("");

      const payload = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (value) payload.append(key, value);
      });

      const response =
        mode === "lost"
          ? await itemsApi.reportLost(payload)
          : await itemsApi.reportFound(payload);

      navigate(`/items/${response.data.item._id}`);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to submit item report.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="panel report-panel">
      <div className="section-heading">
        <div>
          <span className="eyebrow">{mode === "lost" ? "Lost item report" : "Found item report"}</span>
          <h1>{mode === "lost" ? "Tell the campus what went missing" : "Report an item you found"}</h1>
        </div>
      </div>

      <form className="form-grid" onSubmit={handleSubmit}>
        <label>
          Item title
          <input
            required
            value={form.title}
            onChange={(event) => setForm({ ...form, title: event.target.value })}
            placeholder="Black Lenovo laptop"
          />
        </label>

        <label>
          Category
          <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="full-span">
          Detailed description
          <textarea
            required
            rows="5"
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
            placeholder="Add unique identifiers, stickers, scratches, contents, or visible marks."
          />
        </label>

        <label>
          {mode === "lost" ? "Date lost" : "Date found"}
          <input
            type="date"
            required
            value={form.date}
            max={new Date().toISOString().split("T")[0]}
            onChange={(event) => setForm({ ...form, date: event.target.value })}
          />
        </label>

        <label>
          {mode === "lost" ? "Location lost" : "Location found"}
          <select value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })}>
            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </label>

        <label className="full-span">
          Exact spot or nearby landmark
          <input
            value={form.locationDetail}
            onChange={(event) => setForm({ ...form, locationDetail: event.target.value })}
            placeholder="Example: Table beside vending machine or Lab 3 workstation area"
          />
        </label>

        {mode === "found" && (
          <label className="full-span">
            Storage location
            <input
              value={form.storageLocation}
              onChange={(event) => setForm({ ...form, storageLocation: event.target.value })}
              placeholder="Security Office / With Me"
            />
          </label>
        )}

        {mode === "lost" && (
          <label>
            Contact preference
            <select
              value={form.contactPreference}
              onChange={(event) => setForm({ ...form, contactPreference: event.target.value })}
            >
              <option value="email">Email</option>
              <option value="in-app chat">In-app chat</option>
            </select>
          </label>
        )}

        <label className="full-span">
          Upload image
          <input
            type="file"
            accept="image/*"
            onChange={(event) => setForm({ ...form, image: event.target.files?.[0] || null })}
          />
          <small className="muted-text">Images up to 4 MB are supported.</small>
        </label>

        {error && <div className="alert error full-span">{error}</div>}

        <button className="primary-button full-span" disabled={loading} type="submit">
          {loading ? "Submitting..." : mode === "lost" ? "Submit lost report" : "Submit found report"}
        </button>
      </form>
    </section>
  );
};

export default ReportItemPage;
