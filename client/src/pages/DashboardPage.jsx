import { useEffect, useState } from "react";
import { claimsApi, dashboardApi, notificationsApi } from "../api/index.js";
import NotificationList from "../components/notifications/NotificationList.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import LoadingState from "../components/ui/LoadingState.jsx";
import { formatDate } from "../utils/format.js";

const DashboardPage = () => {
  const [data, setData] = useState({
    myItems: [],
    claimsOnMyItems: [],
    myClaims: [],
    notifications: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const { data: response } = await dashboardApi.get();
      setData(response);
      setError("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to load dashboard.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const reviewClaim = async (claimId, status) => {
    try {
      await claimsApi.review(claimId, status);
      await loadDashboard();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to review claim.");
    }
  };

  const markNotificationRead = async (notificationId) => {
    try {
      await notificationsApi.markRead(notificationId);
      await loadDashboard();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to update notification.");
    }
  };

  const markAllNotificationsRead = async () => {
    try {
      await notificationsApi.markAllRead();
      await loadDashboard();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to update notifications.");
    }
  };

  if (loading) return <LoadingState message="Loading your dashboard..." />;

  return (
    <div className="page-stack">
      <section className="panel">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Dashboard</span>
            <h1>Your reports, claims, and notifications</h1>
          </div>
        </div>
        {error && <div className="alert error">{error}</div>}
      </section>

      <section className="panel">
        <div className="section-heading">
          <div>
            <span className="eyebrow">My items</span>
            <h2>Reports you have posted</h2>
          </div>
        </div>
        {data.myItems.length === 0 ? (
          <EmptyState title="No reports yet" description="Your lost and found reports will show up here." />
        ) : (
          <div className="table-list">
            {data.myItems.map((item) => (
              <div className="table-row" key={item._id}>
                <div>
                  <strong>{item.title}</strong>
                  <p>
                    {item.location} - {formatDate(item.date)}
                  </p>
                </div>
                <StatusBadge status={item.status} />
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="panel">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Incoming claims</span>
            <h2>Requests on items you reported</h2>
          </div>
        </div>
        {data.claimsOnMyItems.length === 0 ? (
          <p className="muted-text">No claim requests on your items yet.</p>
        ) : (
          <div className="table-list">
            {data.claimsOnMyItems.map((claim) => (
              <div className="table-row" key={claim._id}>
                <div>
                  <strong>{claim.item?.title}</strong>
                  <p>{claim.claimant?.name}: {claim.proofDescription}</p>
                </div>
                <div className="inline-actions">
                  <StatusBadge status={claim.status} />
                  {claim.status === "pending" && (
                    <>
                      <button className="ghost-button" onClick={() => reviewClaim(claim._id, "approved")}>
                        Accept
                      </button>
                      <button className="ghost-button" onClick={() => reviewClaim(claim._id, "rejected")}>
                        Reject
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="panel">
        <div className="section-heading">
          <div>
            <span className="eyebrow">My claims</span>
            <h2>Requests you have submitted</h2>
          </div>
        </div>
        {data.myClaims.length === 0 ? (
          <p className="muted-text">You have not claimed any items yet.</p>
        ) : (
          <div className="table-list">
            {data.myClaims.map((claim) => (
              <div className="table-row" key={claim._id}>
                <div>
                  <strong>{claim.item?.title}</strong>
                  <p>{claim.proofDescription}</p>
                </div>
                <StatusBadge status={claim.status} />
              </div>
            ))}
          </div>
        )}
      </section>

      <NotificationList
        notifications={data.notifications}
        onMarkRead={markNotificationRead}
        onMarkAllRead={markAllNotificationsRead}
      />
    </div>
  );
};

export default DashboardPage;
