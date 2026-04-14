import { Link } from "react-router-dom";
import StatusBadge from "../ui/StatusBadge.jsx";
import { formatDate, truncate } from "../../utils/format.js";

const ItemCard = ({ item }) => (
  <article className="item-card">
    <div className="item-card-header">
      <div>
        <span className={`pill ${item.reportType}`}>{item.reportType}</span>
        <h3>{item.title}</h3>
      </div>
      <StatusBadge status={item.status} />
    </div>

    <p>{truncate(item.description)}</p>

    <div className="item-meta">
      <span>{item.category}</span>
      <span>{item.location}</span>
      <span>{formatDate(item.date)}</span>
    </div>

    <div className="item-card-footer">
      <div>
        <strong>{item.user?.name || "Campus Reporter"}</strong>
        <small>{item.user?.rollNumber || "Student"}</small>
      </div>
      <Link className="primary-button" to={`/items/${item._id}`}>
        View item
      </Link>
    </div>
  </article>
);

export default ItemCard;
