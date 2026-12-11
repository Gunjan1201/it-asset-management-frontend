import { useState } from "react";
import { Search,Globe } from "lucide-react";
import { getExternalUser,getErrorMessage } from "../services/api";
import ErrorMessage from "../components/ErrorMessage";import Loading from "../components/Loading";
export default function ExternalUserLookup(){
 const [userId,setUserId]=useState("1");const [user,setUser]=useState(null);const [loading,setLoading]=useState(false);const [error,setError]=useState("");
 async function submit(e){e.preventDefault();setLoading(true);setError("");setUser(null);try{setUser(await getExternalUser(Number(userId)));}catch(err){setError(getErrorMessage(err,"Could not retrieve external user."));}finally{setLoading(false);}}
 return <><div className="page-heading"><div><p className="eyebrow">EXTERNAL API</p><h1>External user lookup</h1><p className="muted">Retrieve a user through your existing JSONPlaceholder integration endpoint.</p></div></div>
 <section className="panel form-panel"><form className="toolbar" onSubmit={submit}><div className="search-box"><Search size={17}/><input type="number" min="1" required value={userId} onChange={e=>setUserId(e.target.value)} placeholder="External user ID"/></div><button className="button button-primary"><Search size={16}/> Retrieve user</button></form>
 <ErrorMessage message={error}/>{loading&&<Loading text="Retrieving external user..."/>}{user&&<div className="external-user-card"><div className="detail-device-icon"><Globe size={25}/></div><div><h2>{user.name}</h2><p className="muted">{user.username} · User ID #{user.id}</p></div><div className="detail-grid external-user-grid"><Detail label="Email" value={user.email}/><Detail label="Phone" value={user.phone}/><Detail label="Website" value={user.website}/></div></div>}
 <p className="info-note">This page calls GET /api/v1/external/users/{"{user_id}"}. It does not create or store an application user.</p></section></>;
}
function Detail({label,value}){return <div className="detail-item"><span>{label}</span><strong>{value||"—"}</strong></div>;}
