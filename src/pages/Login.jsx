import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plane, Lock, Mail, ArrowLeft, Loader2 } from 'lucide-react';
import './Login.css';

export default function Login({ setIsAuthenticated }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate authentication
    setTimeout(() => {
      // Find user in localStorage mock database
      const usersStr = localStorage.getItem('users');
      const users = usersStr ? JSON.parse(usersStr) : [];
      
      const foundUser = users.find(u => u.email === email && u.password === password);

      if (foundUser || (email === 'admin@aeropredict.ai' && password === 'admin123')) {
        localStorage.setItem('auth_token', 'mock_token_' + Date.now());
        setIsAuthenticated(true);
        navigate('/');
      } else {
        setError('Invalid email or password. Hint: admin@aeropredict.ai / admin123');
        setIsLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="auth-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={16} /> Back to home
      </Link>
      <div className="bg-grid"></div>

      <div className="auth-container animate-fade-up">
        {/* Left Side Info Panel */}
        <div className="auth-info-side">
          <div className="auth-info-content">
            <Link to="/" className="auth-logo">
              <Plane size={32} className="logo-icon-spin" />
              <span>AeroPredict AI</span>
            </Link>
            
            <div className="info-main">
              <h2>Welcome Back</h2>
              <p>Sign in to access the AeroPredict AI Dashboard and view predictive fleet diagnostics.</p>
            </div>

            {/* Jet Engine CSS Art */}
            <div className="aviation-art">
              <div className="art-ring"></div>
              <div className="art-ring-dashed"></div>
              <div className="art-core"></div>
            </div>
            
            <div className="info-footer">
              <p>Trusted by major aerospace firms worldwide.</p>
            </div>
          </div>
        </div>

        {/* Right Side Form Panel */}
        <div className="auth-form-side">
          <div className="auth-form-content">
            <h3>Account Sign In</h3>
            <p className="form-sub">Enter your credentials to manage your dashboard.</p>

            {error && <div className="auth-error-banner">{error}</div>}

            <form onSubmit={handleLogin}>
              <div className="input-group">
                <label htmlFor="email">Work Email</label>
                <div className="input-container">
                  <Mail className="input-icon" size={18} />
                  <input 
                    type="email" 
                    id="email" 
                    className="input-field" 
                    placeholder="name@company.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
                  />
                </div>
              </div>

              <div className="input-group">
                <label htmlFor="password">Password</label>
                <div className="input-container">
                  <Lock className="input-icon" size={18} />
                  <input 
                    type="password" 
                    id="password" 
                    className="input-field" 
                    placeholder="••••••••" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required 
                  />
                </div>
              </div>

              <div className="form-actions">
                <label className="remember-me">
                  <input 
                    type="checkbox" 
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span>Remember me</span>
                </label>
                <a href="#forgot" className="forgot-pass">Forgot Password?</a>
              </div>

              <button type="submit" className="btn btn-primary btn-glow auth-submit-btn" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin" size={18} style={{ marginRight: '0.5rem' }} /> Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            <div className="auth-divider">
              <span>Or continue with</span>
            </div>

            <button className="btn btn-secondary google-btn">
              <svg viewBox="0 0 24 24" width="18" height="18" style={{ marginRight: '0.5rem' }}>
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              Google Workspace
            </button>

            <p className="auth-footer-text">
              Don't have an account? <Link to="/signup" className="text-secondary-link">Create Account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
