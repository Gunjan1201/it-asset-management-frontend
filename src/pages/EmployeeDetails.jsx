import { useEffect,useState } from "react";
import { Link,useParams } from "react-router-dom";
import { ArrowLeft,Pencil } from "lucide-react";
import { getEmployee,updateEmployee,getErrorMessage } from "../services/api";
import Loading from "../components/Loading";import ErrorMessage from "../components/ErrorMessage";
export default function EmployeeDetails(){
 const {employeeId}=useParams();const [employee,setEmployee]=useState(null);const [loading,setLoading]=useState(true);const [editing,setEditing]=useState(false);const [saving,setSaving]=useState(false);const [error,setError]=useState("");const [message,setMessage]=useState("");
 useEffect(()=>{getEmployee(employeeId).then(setEmployee).catch(e=>setError(getErrorMessage(e,"Could not load employee."))).finally(()=>setLoading(false));},[employeeId]);
 async function submit(e){e.preventDefault();setSaving(true);setError("");setMessage("");const f=new FormData(e.currentTarget);const optional=v=>v||null;const payload={first_name:f.get("first_name"),last_name:f.get("last_name"),email:f.get("email"),department:optional(f.get("department")),job_title:optional(f.get("job_title")),is_active:f.get("is_active")==="true"};
 try{const updated=await updateEmployee(employeeId,payload);setEmployee(updated);setEditing(false);setMessage("Employee updated successfully.");}catch(err){setError(getErrorMessage(err,"Could not update employee."));}finally{setSaving(false);}}
 if(loading)return <Loading text="Loading employee..."/>;
 if(!employee)return <><Link to="/employees" className="back-link"><ArrowLeft size={16}/> Back to employees</Link><ErrorMessage message={error||"Employee not found."}/></>;
 return <><Link to="/employees" className="back-link"><ArrowLeft size={16}/> Back to employees</Link><div className="page-heading"><div><p className="eyebrow">EMPLOYEE DETAILS</p><h1>{employee.first_name} {employee.last_name}</h1><p className="muted">{employee.employee_number} · ID #{employee.id}</p></div><button className="button button-secondary" onClick={()=>setEditing(v=>!v)}><Pencil size={16}/>{editing?"Cancel":"Edit employee"}</button></div>
 <ErrorMessage message={error}/>{message&&<div className="success-message">{message}</div>}
 {editing?<section className="panel form-panel"><h2>Edit employee</h2><form className="asset-form" onSubmit={submit}>
 <label>First name<input name="first_name" defaultValue={employee.first_name} required maxLength="50"/></label><label>Last name<input name="last_name" defaultValue={employee.last_name} required maxLength="50"/></label>
 <label>Email<input name="email" type="email" defaultValue={employee.email} required/></label><label>Department<input name="department" defaultValue={employee.department||""} maxLength="100"/></label><label>Job title<input name="job_title" defaultValue={employee.job_title||""} maxLength="100"/></label>
 <label>Status<select name="is_active" defaultValue={String(employee.is_active)}><option value="true">Active</option><option value="false">Inactive</option></select></label>
 <div className="form-actions full-field"><button className="button button-primary" disabled={saving}>{saving?"Saving...":"Save changes"}</button></div></form></section>:<section className="panel detail-panel"><div className="detail-grid">
 <Detail label="Employee number" value={employee.employee_number}/><Detail label="Email" value={employee.email}/><Detail label="First name" value={employee.first_name}/><Detail label="Last name" value={employee.last_name}/><Detail label="Department" value={employee.department}/><Detail label="Job title" value={employee.job_title}/><Detail label="Status" value={employee.is_active?"Active":"Inactive"}/><Detail label="Created" value={employee.created_at?new Date(employee.created_at).toLocaleString():null}/>
 </div></section>}</>;
}
function Detail({label,value}){return <div className="detail-item"><span>{label}</span><strong>{value||"—"}</strong></div>;}
