import { Link, useNavigate } from "react-router-dom";
import { Button } from "../ui/Button";
import { useAuth } from "../../hooks/useAuth";

export function Navbar() {
  const { user, logout, accessToken } = useAuth();
  const navigate = useNavigate();

  const onLogout = async () => {
    await logout();
    navigate("/auth");
  };

  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/dashboard" className="text-sm font-semibold text-slate-900">
          RBAC Files
        </Link>

        {accessToken && user ? (
          <div className="flex items-center gap-3">
            <div className="text-sm text-slate-600">
              {user.email} <span className="ml-2 rounded-full bg-slate-100 px-2 py-1 text-xs">{user.role}</span>
            </div>
            <Button variant="ghost" onClick={onLogout}>
              Logout
            </Button>
          </div>
        ) : (
          <Button variant="ghost" onClick={() => navigate("/auth")}>
            Login
          </Button>
        )}
      </div>
    </div>
  );
}
