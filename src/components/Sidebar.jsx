import { NavLink } from "react-router-dom";
import { LayoutDashboard, Laptop, PlusCircle, Monitor, Users, ClipboardList, Globe } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Monitor size={21} /></div><div><strong>AssetDesk</strong><span>IT MANAGEMENT</span></div></div>
      <div className="nav-label">WORKSPACE</div>
      <nav className="nav-links">
        <NavLink to="/" end><LayoutDashboard size={18} />Dashboard</NavLink>
        <NavLink to="/assets"><Laptop size={18} />All assets</NavLink>
        <NavLink to="/assets/new"><PlusCircle size={18} />Add asset</NavLink>
        <NavLink to="/employees"><Users size={18} />Employees</NavLink>
        <NavLink to="/assignments"><ClipboardList size={18} />Assignments</NavLink>
        <NavLink to="/external-users"><Globe size={18} />External user lookup</NavLink>
        <NavLink to="/register"><PlusCircle size={18} />Register user</NavLink>
      </nav>
      <div className="sidebar-bottom"><span className="status-dot" /> API-connected workspace</div>
    </aside>
  );
}
