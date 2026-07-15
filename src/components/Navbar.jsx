import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Plane, LogOut, Bell, User } from 'lucide-react';
import './Navbar.css';

export default function Navbar({ isAuthenticated, setIsAuthenticated }) {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    setIsAuthenticated(false);
    navigate('/');
  };

  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';

  if (isAuthPage) return null; // Don't show standard navbar on login/signup

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link to={isAuthenticated ? "/dashboard" : "/"} className="navbar-logo">
          <Plane className="logo-icon" />
          <span className="logo-text">AeroPredict AI</span>
        </Link>
        
        {isAuthenticated ? (
          <nav className="navbar-links">
  <Link
    to="/dashboard"
    className={`nav-link ${location.pathname === "/dashboard" ? "active" : ""}`}
  >
    Dashboard
  </Link>

  <Link
    to="/upload"
    className={`nav-link ${location.pathname === "/upload" ? "active" : ""}`}
  >
    Upload Dataset
  </Link>

  <Link
    to="/result"
    className={`nav-link ${location.pathname === "/result" ? "active" : ""}`}
  >
    Prediction Result
  </Link>

  <Link
    to="/history"
    className={`nav-link ${location.pathname === "/history" ? "active" : ""}`}
  >
    History
  </Link>
</nav>
        ) : (
          <nav className="navbar-links">
            <Link to="/" className="nav-link">Home</Link>
            <a href="#features" className="nav-link">Features</a>
            <a href="#how-it-works" className="nav-link">How It Works</a>
          </nav>
        )}

        <div className="navbar-actions">
          {isAuthenticated ? (
            <div className="auth-nav-group">
              <button className="nav-icon-btn" aria-label="Notifications">
                <Bell size={20} />
                <span className="notification-badge"></span>
              </button>
              <div className="user-profile-badge">
                <User size={18} />
                <span className="profile-text">Engineer</span>
              </div>
              <button onClick={handleLogout} className="btn btn-secondary logout-btn" title="Logout">
                <LogOut size={16} />
                <span className="logout-text">Logout</span>
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary">Login</Link>
              <Link to="/signup" className="btn btn-primary btn-glow">Get Started</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
