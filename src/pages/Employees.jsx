import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search, RefreshCw } from "lucide-react";
import { getEmployees, getErrorMessage } from "../services/api";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

export default function Employees() {
  const [employees,setEmployees]=useState([]); const [search,setSearch]=useState(""); const [department,setDepartment]=useState(""); const [activeOnly,setActiveOnly]=useState(false);
  const [loading,setLoading]=useState(true); const [error,setError]=useState("");
  async function load(params={}) { setLoading(true);setError(""); try { const q={skip:0,limit:100,...params}; if(!q.search) delete q.search; if(!q.department) delete q.department; setEmployees(await getEmployees(q)); } catch(e){setError(getErrorMessage(e,"Could not load employees."));} finally{setLoading(false);} }
  useEffect(()=>{load();},[]);
  function submit(e){e.preventDefault();load({search:search.trim(),department:department.trim(),active_only:activeOnly});}
  return <>
    <div className="page-heading"><div><p className="eyebrow">PEOPLE</p><h1>Employees</h1><p className="muted">Manage employee records already supported by the API.</p></div><Link className="button button-primary" to="/employees/new"><Plus size={17}/> Add employee</Link></div>
    <section className="panel"><form className="toolbar" onSubmit={submit}>
      <div className="search-box"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search employees..."/></div>
      <input className="filter-input" value={department} onChange={e=>setDepartment(e.target.value)} placeholder="Department" aria-label="Department filter"/>
      <label className="check-filter"><input type="checkbox" checked={activeOnly} onChange={e=>setActiveOnly(e.target.checked)}/> Active only</label>
      <button className="button button-secondary" type="submit">Apply</button><button className="icon-button" type="button" title="Refresh" onClick={()=>{setSearch("");setDepartment("");setActiveOnly(false);load();}}><RefreshCw size={17}/></button>
    </form><ErrorMessage message={error}/>
    {loading?<Loading text="Loading employees..."/>:<div className="table-wrap"><table><thead><tr><th>Employee #</th><th>Name</th><th>Email</th><th>Department</th><th>Job title</th><th>Status</th></tr></thead><tbody>
      {employees.map(emp=><tr key={emp.id}><td><Link className="text-link" to={`/employees/${emp.id}`}>{emp.employee_number}</Link></td><td><strong>{emp.first_name} {emp.last_name}</strong></td><td>{emp.email}</td><td>{emp.department||"—"}</td><td>{emp.job_title||"—"}</td><td><span className={`status-badge ${emp.is_active?"status-available":"status-retired"}`}>{emp.is_active?"Active":"Inactive"}</span></td></tr>)}
    </tbody></table>{employees.length===0&&<div className="empty-state">No employees found.</div>}</div>}
    <div className="table-footer">Showing {employees.length} record(s), maximum 100 per request.</div></section>
  </>;
}
