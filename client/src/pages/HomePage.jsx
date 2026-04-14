import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { itemsApi } from "../api/index.js";
import ItemCard from "../components/items/ItemCard.jsx";
import ItemFilters from "../components/items/ItemFilters.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import LoadingState from "../components/ui/LoadingState.jsx";

const initialFilters = {
  search: "",
  category: "",
  status: "",
  reportType: "",
  location: "",
  dateFrom: "",
  dateTo: "",
  sort: "latest",
};

const defaultMetadata = {
  categories: ["Electronics", "Books", "ID Cards", "Accessories", "Others"],
  locations: [],
};

const HomePage = () => {
  const [filters, setFilters] = useState(initialFilters);
  const [items, setItems] = useState([]);
  const [metadata, setMetadata] = useState(defaultMetadata);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadItems = async (activeFilters = filters) => {
    try {
      setLoading(true);
      const { data } = await itemsApi.list(activeFilters);
      setItems(data.items);
      setMetadata(data.metadata);
      setError("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to load items.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems(initialFilters);
  }, []);

  const handleChange = (event) => {
    const nextFilters = {
      ...filters,
      [event.target.name]: event.target.value,
    };
    setFilters(nextFilters);
    loadItems(nextFilters);
  };

  const lostItems = items.filter((item) => item.reportType === "lost").slice(0, 4);
  const foundItems = items.filter((item) => item.reportType === "found").slice(0, 4);

  return (
    <div className="page-stack">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">College-first recovery system</span>
          <h1>Find what was lost. Return what was found. Verify every claim.</h1>
          <p>
            A secure campus portal for students to report missing belongings, discover
            likely matches, and complete verified claim handovers using roll-number authentication.
          </p>
          <div className="hero-actions">
            <Link className="primary-button" to="/report/lost">
              Report lost item
            </Link>
            <Link className="ghost-button" to="/report/found">
              Report found item
            </Link>
          </div>
        </div>

        <div className="hero-panel">
          <div className="hero-metric">
            <span>Smart matches</span>
            <strong>Keyword + date + location scoring</strong>
          </div>
          <div className="hero-metric">
            <span>Secure identity</span>
            <strong>College roll-number validation with JWT</strong>
          </div>
          <div className="hero-metric">
            <span>Moderation</span>
            <strong>Admin tools for verification and spam cleanup</strong>
          </div>
        </div>
      </section>

      <ItemFilters
        filters={filters}
        metadata={metadata}
        onChange={handleChange}
        onReset={() => {
          setFilters(initialFilters);
          loadItems(initialFilters);
        }}
      />

      {error && <div className="alert error">{error}</div>}
      {loading ? <LoadingState message="Loading recent campus reports..." /> : null}

      {!loading && items.length === 0 && (
        <EmptyState
          title="No items matched the current filters"
          description="Try relaxing the search terms or resetting the filters to see more campus activity."
        />
      )}

      {!loading && items.length > 0 && (
        <>
          <section className="section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Recent lost reports</span>
                <h2>Students looking for these items</h2>
              </div>
            </div>
            <div className="card-grid">
              {lostItems.map((item) => (
                <ItemCard key={item._id} item={item} />
              ))}
            </div>
          </section>

          <section className="section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Recent found reports</span>
                <h2>Items waiting to be claimed</h2>
              </div>
            </div>
            <div className="card-grid">
              {foundItems.map((item) => (
                <ItemCard key={item._id} item={item} />
              ))}
            </div>
          </section>

          <section className="section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">All results</span>
                <h2>Filtered campus activity</h2>
              </div>
            </div>
            <div className="card-grid">
              {items.map((item) => (
                <ItemCard key={item._id} item={item} />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default HomePage;
