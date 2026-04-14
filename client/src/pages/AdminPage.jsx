import { useEffect, useState } from "react";
import { adminApi, claimsApi } from "../api/index.js";
import AdminStats from "../components/admin/AdminStats.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import LoadingState from "../components/ui/LoadingState.jsx";

const AdminPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadOverview = async () => {
    try {
      setLoading(true);
      const { data: response } = await adminApi.overview();
      setData(response);
      setError("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load admin panel.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOverview();
  }, []);

  const handleDeleteItem = async (id) => {
    try {
      await adminApi.deleteItem(id);
      await loadOverview();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to delete item.");
    }
  };

  const handleVerifyItem = async (id) => {
    try {
      await adminApi.verifyItem(id);
      await loadOverview();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to verify item.");
    }
  };

  const handleReviewClaim = async (id, status) => {
    try {
      await claimsApi.review(id, status);
      await loadOverview();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to review claim.");
    }
  };

  if (loading) return <LoadingState message="Loading admin controls..." />;
  if (!data) return <div className="alert error">{error}</div>;

  return (
    <div className="page-stack">
      <section className="panel">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Admin dashboard</span>
            <h1>Moderation, verification, and system activity</h1>
          </div>
        </div>
        {error && <div className="alert error">{error}</div>}
      </section>

      <AdminStats stats={data.stats} />

      <section className="panel">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Claims</span>
            <h2>Review pending ownership requests</h2>
          </div>
        </div>
        <div className="table-list">
          {data.claims.map((claim) => (
            <div className="table-row" key={claim._id}>
              <div>
                <strong>{claim.item?.title}</strong>
                <p>{claim.claimant?.name}: {claim.proofDescription}</p>
              </div>
              <div className="inline-actions">
                <StatusBadge status={claim.status} />
                {claim.status === "pending" && (
                  <>
                    <button className="ghost-button" onClick={() => handleReviewClaim(claim._id, "approved")}>
                      Approve
                    </button>
                    <button className="ghost-button" onClick={() => handleReviewClaim(claim._id, "rejected")}>
                      Reject
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Items</span>
            <h2>Manage reports and verification</h2>
          </div>
        </div>
        <div className="table-list">
          {data.items.map((item) => (
            <div className="table-row" key={item._id}>
              <div>
                <strong>{item.title}</strong>
                <p>{item.user?.name} - {item.location}</p>
              </div>
              <div className="inline-actions">
                <StatusBadge status={item.status} />
                <button className="ghost-button" onClick={() => handleVerifyItem(item._id)}>
                  Verify
                </button>
                <button className="ghost-button" onClick={() => handleDeleteItem(item._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="panel two-column">
        <div>
          <div className="section-heading">
            <div>
              <span className="eyebrow">Users</span>
              <h2>Registered campus accounts</h2>
            </div>
          </div>
          <div className="table-list compact">
            {data.users.map((user) => (
              <div className="table-row" key={user._id}>
                <div>
                  <strong>{user.name}</strong>
                  <p>{user.rollNumber}</p>
                </div>
                <StatusBadge status={user.role} />
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="section-heading">
            <div>
              <span className="eyebrow">Activity logs</span>
              <h2>Recent platform actions</h2>
            </div>
          </div>
          <div className="table-list compact">
            {data.logs.map((log) => (
              <div className="table-row" key={log._id}>
                <div>
                  <strong>{log.action}</strong>
                  <p>{log.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminPage;
