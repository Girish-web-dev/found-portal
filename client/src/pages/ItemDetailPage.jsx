import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { claimsApi, itemsApi } from "../api/index.js";
import MatchList from "../components/items/MatchList.jsx";
import ClaimModal from "../components/items/ClaimModal.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import LoadingState from "../components/ui/LoadingState.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { formatDate } from "../utils/format.js";

const ItemDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [claimModalOpen, setClaimModalOpen] = useState(false);
  const [claimLoading, setClaimLoading] = useState(false);

  const loadItem = async () => {
    try {
      setLoading(true);
      const response = await itemsApi.detail(id);
      setData(response.data);
      setError("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load item.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItem();
  }, [id]);

  const handleClaim = async (payload) => {
    try {
      setClaimLoading(true);
      await claimsApi.create({ itemId: id, ...payload });
      setClaimModalOpen(false);
      await loadItem();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Claim submission failed.");
    } finally {
      setClaimLoading(false);
    }
  };

  if (loading) return <LoadingState message="Loading item details..." />;
  if (error && !data) return <div className="alert error">{error}</div>;
  if (!data) return null;

  const { item, matches, claims } = data;
  const currentUserId = user?.id || user?._id;
  const canClaim =
    user &&
    item.reportType === "found" &&
    item.status === "found" &&
    currentUserId !== item.user?._id;

  return (
    <div className="page-stack">
      {error && <div className="alert error">{error}</div>}

      <section className="detail-hero">
        <div className="detail-copy">
          <div className="detail-heading">
            <span className={`pill ${item.reportType}`}>{item.reportType}</span>
            <StatusBadge status={item.status} />
          </div>
          <h1>{item.title}</h1>
          <p>{item.description}</p>

          <div className="detail-facts">
            <div>
              <span>Category</span>
              <strong>{item.category}</strong>
            </div>
            <div>
              <span>Date</span>
              <strong>{formatDate(item.date)}</strong>
            </div>
            <div>
              <span>Location</span>
              <strong>{item.location}</strong>
            </div>
            <div>
              <span>Reported by</span>
              <strong>{item.user?.name}</strong>
            </div>
          </div>

          {item.locationDetail && (
            <p className="muted-text">Exact spot: {item.locationDetail}</p>
          )}
          {item.storageLocation && (
            <p className="muted-text">Stored at: {item.storageLocation}</p>
          )}

          {canClaim && (
            <button className="primary-button" type="button" onClick={() => setClaimModalOpen(true)}>
              Claim item
            </button>
          )}
        </div>

        <div className="detail-image">
          {item.imageUrl ? (
            <img src={item.imageUrl} alt={item.title} />
          ) : (
            <div className="image-placeholder">No image uploaded</div>
          )}
        </div>
      </section>

      <section className="panel">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Possible matches</span>
            <h2>Smart suggestions based on similarity signals</h2>
          </div>
        </div>
        {matches.length > 0 ? (
          <MatchList matches={matches} />
        ) : (
          <p className="muted-text">No strong matches available yet.</p>
        )}
      </section>

      <section className="panel">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Claim activity</span>
            <h2>Requests for this item</h2>
          </div>
        </div>
        {claims.length > 0 ? (
          <div className="table-list">
            {claims.map((claim) => (
              <div className="table-row" key={claim._id}>
                <div>
                  <strong>{claim.claimant?.name}</strong>
                  <p>{claim.proofDescription}</p>
                </div>
                <StatusBadge status={claim.status} />
              </div>
            ))}
          </div>
        ) : (
          <p className="muted-text">No claims have been submitted for this item.</p>
        )}
      </section>

      {claimModalOpen && (
        <ClaimModal loading={claimLoading} onClose={() => setClaimModalOpen(false)} onSubmit={handleClaim} />
      )}
    </div>
  );
};

export default ItemDetailPage;
