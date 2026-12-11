import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search, RefreshCw } from "lucide-react";
import { getAssets } from "../services/api";
import StatusBadge from "../components/StatusBadge";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

export default function Assets() {
  const [assets, setAssets] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadAssets() {
    setLoading(true); setError("");
    try {
      const params = { skip: 0, limit: 100 };
      if (search.trim()) params.search = search.trim();
      if (status) params.status = status;
      if (category) params.category = category;
      setAssets(await getAssets(params));
    } catch (err) {
      setError(err.response?.data?.detail || "Could not retrieve assets.");
    } finally { setLoading(false); }
  }

  useEffect(() => { loadAssets(); }, []);

  function submitSearch(event) {
    event.preventDefault();
    loadAssets();
  }

  return (
    <>
      <div className="page-heading"><div><p className="eyebrow">INVENTORY</p><h1>All assets</h1><p className="muted">Browse and manage registered company equipment.</p></div><Link className="button button-primary" to="/assets/new"><Plus size={17} /> Add asset</Link></div>
      <section className="panel">
        <form className="toolbar" onSubmit={submitSearch}>
          <div className="search-box"><Search size={17} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search assets..." /></div>
          <select value={category} onChange={e => setCategory(e.target.value)} aria-label="Filter by category">
            <option value="">All categories</option><option value="laptop">Laptop</option><option value="desktop">Desktop</option><option value="monitor">Monitor</option><option value="mobile">Mobile</option><option value="printer">Printer</option><option value="network">Network</option><option value="accessory">Accessory</option><option value="other">Other</option>
          </select>
          <select value={status} onChange={e => setStatus(e.target.value)} aria-label="Filter by status">
            <option value="">All statuses</option><option value="available">Available</option><option value="assigned">Assigned</option><option value="under_repair">Under repair</option><option value="retired">Retired</option><option value="disposed">Disposed</option>
          </select>
          <button className="button button-secondary" type="submit"><Search size={16} /> Apply</button>
          <button className="icon-button" type="button" onClick={() => {setSearch("");setStatus("");setCategory("");setTimeout(loadAssets,0);}} title="Refresh / clear filters"><RefreshCw size={17} /></button>
        </form>
        <ErrorMessage message={error} />
        {loading ? <Loading text="Loading assets..." /> : (
          <div className="table-wrap"><table><thead><tr><th>Asset tag</th><th>Asset name</th><th>Category</th><th>Manufacturer</th><th>Location</th><th>Status</th></tr></thead><tbody>
            {assets.map(asset => <tr key={asset.id}>
              <td><Link className="text-link" to={`/assets/${asset.id}`}>{asset.asset_tag}</Link></td><td><strong>{asset.name}</strong><small className="table-subtext">{asset.model_number || "No model specified"}</small></td><td className="capitalize">{asset.category}</td><td>{asset.manufacturer || "—"}</td><td>{asset.location || "—"}</td><td><StatusBadge status={asset.status} /></td>
            </tr>)}
          </tbody></table>{assets.length === 0 && <div className="empty-state">No matching assets found.</div>}</div>
        )}
        <div className="table-footer">Showing {assets.length} record(s), maximum 100 per request.</div>
      </section>
    </>
  );
}
