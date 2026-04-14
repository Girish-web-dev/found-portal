const AdminStats = ({ stats }) => (
  <section className="stats-grid">
    <article className="stat-card">
      <span>Total users</span>
      <strong>{stats.totalUsers}</strong>
    </article>
    <article className="stat-card">
      <span>Total items</span>
      <strong>{stats.totalItems}</strong>
    </article>
    <article className="stat-card">
      <span>Pending claims</span>
      <strong>{stats.activeClaims}</strong>
    </article>
    <article className="stat-card">
      <span>Unread notifications</span>
      <strong>{stats.unreadNotifications}</strong>
    </article>
  </section>
);

export default AdminStats;
