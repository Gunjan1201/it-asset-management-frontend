const labels = {
  available: "Available",
  assigned: "Assigned",
  under_repair: "Under repair",
  retired: "Retired",
  disposed: "Disposed"
};

export default function StatusBadge({ status }) {
  return <span className={`status-badge status-${status}`}>{labels[status] || status || "Unknown"}</span>;
}
