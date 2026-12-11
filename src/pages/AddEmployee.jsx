import { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { createEmployee,getErrorMessage } from "../services/api";
import ErrorMessage from "../components/ErrorMessage";
export default function AddEmployee(){
 const navigate=useNavigate();const [saving,setSaving]=useState(false);const [error,setError]=useState("");
 async function submit(e){e.preventDefault();setSaving(true);setError("");const f=new FormData(e.currentTarget);const optional=v=>v||null;
 const payload={employee_number:f.get("employee_number").trim(),first_name:f.get("first_name").trim(),last_name:f.get("last_name").trim(),email:f.get("email").trim(),department:optional(f.get("department")),job_title:optional(f.get("job_title")),is_active:f.get("is_active")==="true"};
 try{const emp=await createEmployee(payload);navigate(`/employees/${emp.id}`);}catch(err){setError(getErrorMessage(err,"Could not create employee."));}finally{setSaving(false);}}
 return <><Link to="/employees" className="back-link"><ArrowLeft size={16}/> Back to employees</Link><div className="page-heading"><div><p className="eyebrow">PEOPLE</p><h1>Add employee</h1><p className="muted">Create an employee record using the EmployeeCreate schema.</p></div></div>
 <section className="panel form-panel"><ErrorMessage message={error}/><form className="asset-form" onSubmit={submit}>
 <label>Employee number *<input name="employee_number" required minLength="2" maxLength="30" placeholder="EMP-3002"/></label>
 <label>First name *<input name="first_name" required maxLength="50"/></label><label>Last name *<input name="last_name" required maxLength="50"/></label>
 <label>Email *<input name="email" type="email" required/></label><label>Department<input name="department" maxLength="100"/></label><label>Job title<input name="job_title" maxLength="100"/></label>
 <label>Status<select name="is_active" defaultValue="true"><option value="true">Active</option><option value="false">Inactive</option></select></label>
 <div className="form-actions full-field"><button type="button" className="button button-secondary" onClick={()=>navigate("/employees")}>Cancel</button><button className="button button-primary" disabled={saving}>{saving?"Saving...":"Create employee"}</button></div>
 </form></section></>;
}
