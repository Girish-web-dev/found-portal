import { formatDate } from "../../utils/format.js";

const NotificationList = ({ notifications, onMarkRead, onMarkAllRead }) => (
  <section className="panel">
    <div className="section-heading">
      <div>
        <span className="eyebrow">Notifications</span>
        <h2>Updates that need your attention</h2>
      </div>
      {notifications.length > 0 && (
        <button type="button" className="ghost-button" onClick={onMarkAllRead}>
          Mark all as read
        </button>
      )}
    </div>

    <div className="notification-list">
      {notifications.map((notification) => (
        <button
          type="button"
          key={notification._id}
          className={`notification-card ${notification.read ? "is-read" : ""}`}
          onClick={() => onMarkRead(notification._id)}
        >
          <div>
            <strong>{notification.title}</strong>
            <p>{notification.message}</p>
          </div>
          <small>{formatDate(notification.createdAt)}</small>
        </button>
      ))}
      {notifications.length === 0 && <p className="muted-text">No notifications yet.</p>}
    </div>
  </section>
);

export default NotificationList;
