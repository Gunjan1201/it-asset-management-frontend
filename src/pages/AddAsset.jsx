import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { createAsset } from "../services/api";
import ErrorMessage from "../components/ErrorMessage";

export default function AddAsset() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault(); setSaving(true); setError("");
    const form = new FormData(event.currentTarget);
    const optional = value => value ? value : null;
    const price = form.get("purchase_price");
    const payload = {
      asset_tag: form.get("asset_tag").trim(),
      name: form.get("name").trim(),
      category: form.get("category"),
      manufacturer: optional(form.get("manufacturer")),
      model_number: optional(form.get("model_number")),
      serial_number: optional(form.get("serial_number")),
      purchase_price: price ? Number(price) : null,
      purchase_date: optional(form.get("purchase_date")),
      warranty_expiry: optional(form.get("warranty_expiry")),
      status: form.get("status"),
      description: optional(form.get("description")),
      location: optional(form.get("location"))
    };
    try {
      const created = await createAsset(payload);
      navigate(`/assets/${created.id}`);
    } catch (err) {
      const detail = err.response?.data?.detail;
      setError(Array.isArray(detail) ? detail.map(item => item.msg).join(", ") : (detail || "Could not create asset."));
    } finally { setSaving(false); }
  }

  return <>
    <Link to="/assets" className="back-link"><ArrowLeft size={16} /> Back to assets</Link>
    <div className="page-heading"><div><p className="eyebrow">INVENTORY</p><h1>Add new asset</h1><p className="muted">Register a device or piece of equipment.</p></div></div>
    <section className="panel form-panel">
      <ErrorMessage message={error} />
      <form className="asset-form" onSubmit={handleSubmit}>
        <label>Asset tag *<input name="asset_tag" placeholder="e.g. IT-LAP-703" required minLength="3" maxLength="30" /></label>
        <label>Asset name *<input name="name" placeholder="e.g. Dell Latitude 5440" required minLength="2" maxLength="100" /></label>
        <label>Category *<select name="category" defaultValue="laptop" required><option value="laptop">Laptop</option><option value="desktop">Desktop</option><option value="monitor">Monitor</option><option value="mobile">Mobile</option><option value="printer">Printer</option><option value="network">Network</option><option value="accessory">Accessory</option><option value="other">Other</option></select></label>
        <label>Status<select name="status" defaultValue="available"><option value="available">Available</option><option value="assigned">Assigned</option><option value="under_repair">Under repair</option><option value="retired">Retired</option><option value="disposed">Disposed</option></select></label>
        <label>Manufacturer<input name="manufacturer" placeholder="e.g. Dell" maxLength="50" /></label>
        <label>Model number<input name="model_number" placeholder="e.g. Latitude 5440" maxLength="100" /></label>
        <label>Serial number<input name="serial_number" placeholder="Serial number" maxLength="100" /></label>
        <label>Location<input name="location" placeholder="e.g. Halifax office" maxLength="100" /></label>
        <label>Purchase price<input name="purchase_price" type="number" min="0" step="0.01" placeholder="0.00" /></label>
        <label>Purchase date<input name="purchase_date" type="date" /></label>
        <label>Warranty expiry<input name="warranty_expiry" type="date" /></label>
        <label className="full-field">Description<textarea name="description" rows="3" maxLength="500" placeholder="Additional information..." /></label>
        <div className="form-actions full-field"><button type="button" className="button button-secondary" onClick={() => navigate("/assets")}>Cancel</button><button className="button button-primary" disabled={saving}>{saving ? "Saving..." : "Create asset"}</button></div>
      </form>
    </section>
  </>;
}
