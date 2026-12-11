import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, CalendarDays, MapPin, Pencil, Trash2 } from "lucide-react";
import { getAsset, updateAsset, deleteAsset, getErrorMessage } from "../services/api";
import StatusBadge from "../components/StatusBadge";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

export default function AssetDetails() {
  const { assetId } = useParams();
  const [asset, setAsset] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    getAsset(assetId).then(setAsset).catch(err => setError(err.response?.data?.detail || "Could not load this asset.")).finally(() => setLoading(false));
  }, [assetId]);

  async function handleDelete() {
    if (!window.confirm(`Delete asset ${asset.asset_tag}? This cannot be undone.`)) return;
    setDeleting(true); setError("");
    try { await deleteAsset(assetId); navigate("/assets", { replace: true }); }
    catch (err) { setError(getErrorMessage(err, "Could not delete asset.")); }
    finally { setDeleting(false); }
  }

  async function handleUpdate(event) {
    event.preventDefault(); setSaving(true); setError(""); setMessage("");
    const form = new FormData(event.currentTarget);
    const payload = {
      name: form.get("name"),
      status: form.get("status"),
      location: form.get("location") || null,
      description: form.get("description") || null
    };
    try {
      const updated = await updateAsset(assetId, payload);
      setAsset(updated); setEditing(false); setMessage("Asset updated successfully.");
    } catch (err) {
      setError(getErrorMessage(err, "Could not update asset."));
    } finally { setSaving(false); }
  }

  if (loading) return <Loading text="Loading asset details..." />;
  if (error && !asset) return <><Link to="/assets" className="back-link"><ArrowLeft size={16} /> Back to assets</Link><ErrorMessage message={error} /></>;
  if (!asset) return null;

  return <>
    <Link to="/assets" className="back-link"><ArrowLeft size={16} /> Back to assets</Link>
    <div className="page-heading"><div><p className="eyebrow">ASSET DETAILS</p><h1>{asset.name}</h1><p className="muted">{asset.asset_tag} · ID #{asset.id}</p></div><div className="heading-actions"><button className="button button-secondary" onClick={() => setEditing(!editing)}><Pencil size={16} /> {editing ? "Cancel editing" : "Edit asset"}</button><button className="button button-danger" onClick={handleDelete} disabled={deleting}><Trash2 size={16}/>{deleting ? "Deleting..." : "Delete asset"}</button></div></div>
    <ErrorMessage message={error} />
    {message && <div className="success-message">{message}</div>}
    {editing ? <section className="panel form-panel"><h2>Edit asset</h2><form className="asset-form" onSubmit={handleUpdate}>
      <label>Asset name<input name="name" defaultValue={asset.name} required minLength="2" /></label>
      <label>Status<select name="status" defaultValue={asset.status}><option value="available">Available</option><option value="assigned">Assigned</option><option value="under_repair">Under repair</option><option value="retired">Retired</option><option value="disposed">Disposed</option></select></label>
      <label>Location<input name="location" defaultValue={asset.location || ""} /></label>
      <label className="full-field">Description<textarea name="description" defaultValue={asset.description || ""} rows="3" /></label>
      <div className="form-actions"><button className="button button-primary" disabled={saving}>{saving ? "Saving..." : "Save changes"}</button></div>
    </form></section> : <section className="panel detail-panel">
      <div className="detail-top"><div className="detail-device-icon">⌘</div><div><h2>{asset.name}</h2><p className="muted">{asset.manufacturer || "Manufacturer not specified"} {asset.model_number ? `· ${asset.model_number}` : ""}</p></div><StatusBadge status={asset.status} /></div>
      <div className="detail-grid">
        <Detail label="Asset tag" value={asset.asset_tag} /><Detail label="Category" value={asset.category} capitalize />
        <Detail label="Serial number" value={asset.serial_number} /><Detail label="Manufacturer" value={asset.manufacturer} />
        <Detail label="Model number" value={asset.model_number} /><Detail label="Location" value={asset.location} icon={<MapPin size={15} />} />
        <Detail label="Purchase price" value={asset.purchase_price != null ? `$${asset.purchase_price}` : null} /><Detail label="Purchase date" value={asset.purchase_date} icon={<CalendarDays size={15} />} />
        <Detail label="Warranty expiry" value={asset.warranty_expiry} /><Detail label="Created" value={asset.created_at ? new Date(asset.created_at).toLocaleString() : null} />
        <div className="detail-item full-field"><span>Description</span><strong>{asset.description || "No description provided"}</strong></div>
      </div>
    </section>}
  </>;
}

function Detail({ label, value, capitalize = false, icon }) {
  return <div className="detail-item"><span>{icon}{label}</span><strong className={capitalize ? "capitalize" : ""}>{value || "—"}</strong></div>;
}
