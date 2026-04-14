import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import { getStoredTheme, setStoredTheme } from "../../utils/storage.js";

const AppShell = ({ children }) => {
  const { user, logout, loading } = useAuth();
  const [theme, setTheme] = useState(getStoredTheme());

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    setStoredTheme(theme);
  }, [theme]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/" className="brand">
          <span className="brand-badge">CLF</span>
          <span>
            <strong>Campus Lost & Found Portal</strong>
            <small>Smarter recovery across your college campus</small>
          </span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          {user && <NavLink to="/dashboard">Dashboard</NavLink>}
          {user && <NavLink to="/report/lost">Report Lost</NavLink>}
          {user && <NavLink to="/report/found">Report Found</NavLink>}
          {user?.role === "admin" && <NavLink to="/admin">Admin</NavLink>}
        </nav>

        <div className="topbar-actions">
          <button
            type="button"
            className="ghost-button"
            onClick={() => setTheme((current) => (current === "light" ? "dark" : "light"))}
          >
            {theme === "light" ? "Dark mode" : "Light mode"}
          </button>

          {!loading && !user && (
            <>
              <Link to="/login" className="ghost-button">
                Login
              </Link>
              <Link to="/signup" className="primary-button">
                Sign up
              </Link>
            </>
          )}

          {user && (
            <>
              <div className="user-chip">
                <strong>{user.name}</strong>
                <span>{user.rollNumber}</span>
              </div>
              <button type="button" className="ghost-button" onClick={logout}>
                Logout
              </button>
            </>
          )}
        </div>
      </header>

      <main className="page-shell">{children}</main>

      <footer className="footer">
        <p>Secure reporting, intelligent matching, and verified claims for college campuses.</p>
      </footer>
    </div>
  );
};

export default AppShell;
