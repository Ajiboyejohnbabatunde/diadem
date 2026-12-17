import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Crown, Menu, X, LogOut, UserCircle2, LayoutDashboard } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Sync user state whenever route changes
  useEffect(() => {
    try {
      const stored = localStorage.getItem("diadem_user");
      setUser(stored ? JSON.parse(stored) : null);
    } catch {
      setUser(null);
    }
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("diadem_token");
    localStorage.removeItem("diadem_user");
    setUser(null);
    setMenuOpen(false);
    navigate("/signin");
  };

  const dashboardPath =
    user?.role === "admin"
      ? "/admin"
      : user?.role === "vendor"
      ? "/vendor/dashboard"
      : "/messages";

  const dashboardLabel =
    user?.role === "admin"
      ? "Admin Panel"
      : user?.role === "vendor"
      ? "Vendor Portal"
      : "Messages";

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Properties", path: "/listings" },
    { name: "Services", path: "/services" },
    { name: "Contacts", path: "/contacts" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-[#0d3b2e] text-white sticky top-0 z-50 border-b border-white/10 shadow-md">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-xl bg-white/10 border border-[#d4a843]/40 flex items-center justify-center">
            <Crown className="w-5 h-5 text-[#d4a843]" />
          </span>
          <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
            Diadem
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-7 text-sm font-medium">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`transition ${
                  isActive(link.path)
                    ? "text-[#d4a843] font-bold"
                    : "text-slate-200 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop Auth / Logged-In User Controls */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <Link
                to={dashboardPath}
                className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-[#d4a843] inline-flex items-center gap-1.5 transition"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                {dashboardLabel}
              </Link>

              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-white">
                <UserCircle2 className="w-4 h-4 text-[#d4a843]" />
                {user.fullName}
              </span>

              <button
                type="button"
                onClick={handleLogout}
                className="px-3.5 py-2 rounded-xl bg-red-600/90 hover:bg-red-600 text-white text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/signin"
                className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-200 hover:text-white transition"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="px-5 py-2.5 rounded-xl bg-[#d4a843] hover:bg-[#c29735] text-white text-sm font-bold shadow-sm transition"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-xl bg-white/10 text-white"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0a2f24] border-t border-white/10 px-4 pt-3 pb-5 space-y-3">
          {user && (
            <div className="p-3 rounded-xl bg-white/10 flex items-center justify-between">
              <span className="flex items-center gap-2 text-xs font-bold text-white">
                <UserCircle2 className="w-4 h-4 text-[#d4a843]" />
                {user.fullName}
              </span>
              <span className="text-[11px] uppercase font-bold text-[#d4a843]">
                {user.role}
              </span>
            </div>
          )}

          <ul className="space-y-1.5 text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={`block px-3 py-2 rounded-xl ${
                    isActive(link.path)
                      ? "bg-white/10 text-[#d4a843] font-bold"
                      : "text-slate-200 hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            {user ? (
              <>
                <Link
                  to={dashboardPath}
                  onClick={() => setMenuOpen(false)}
                  className="w-full py-2.5 rounded-xl bg-[#d4a843] text-white text-center text-sm font-bold"
                >
                  Go to {dashboardLabel}
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full py-2.5 rounded-xl bg-red-600 text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/signin"
                  onClick={() => setMenuOpen(false)}
                  className="w-full py-2.5 rounded-xl border border-white/20 text-center text-sm font-semibold"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMenuOpen(false)}
                  className="w-full py-2.5 rounded-xl bg-[#d4a843] text-white text-center text-sm font-bold"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
