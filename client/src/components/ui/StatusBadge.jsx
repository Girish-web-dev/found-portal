import { getStatusTone } from "../../utils/format.js";

const StatusBadge = ({ status }) => (
  <span className={`status-badge ${getStatusTone(status)}`}>{status}</span>
);

export default StatusBadge;
