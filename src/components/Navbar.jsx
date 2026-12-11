import { LogOut, CircleUserRound } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { logout } = useAuth();
  return (
    <header className="topbar">
      <div className="breadcrumb">Workspace <span>/</span> Asset management</div>
      <div className="topbar-right">
        <div className="user-chip"><CircleUserRound size={19} /><span>IT user</span></div>
        <button className="button button-ghost button-small" onClick={logout}>
          <LogOut size={16} /> Logout
        </button>
      </div>
    </header>
  );
}
