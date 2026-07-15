import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plane, Lock, Mail, User, Building, Briefcase, ArrowLeft, Check, AlertCircle, Loader2 } from 'lucide-react';
import './Signup.css';

export default function Signup({ setIsAuthenticated }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    organization: '',
    role: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  });
  
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, text: 'Weak', color: 'var(--color-danger)' });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: type === 'checkbox' ? checked : value
    }));
  };

  // Password strength check
  useEffect(() => {
    const password = formData.password;
    if (!password) {
      setPasswordStrength({ score: 0, text: 'Weak', color: 'var(--color-danger)' });
      return;
    }

    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    let text = 'Weak';
    let color = 'var(--color-danger)';
    if (score === 2) {
      text = 'Fair';
      color = 'var(--color-warning)';
    } else if (score === 3) {
      text = 'Good';
      color = 'var(--color-accent)';
    } else if (score >= 4) {
      text = 'Strong';
      color = 'var(--color-success)';
    }

    setPasswordStrength({ score, text, color });
  }, [formData.password]);

  // Form validation
  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = 'Please enter a valid email address';
    if (!formData.organization.trim()) newErrors.organization = 'Organization name is required';
    if (!formData.role) newErrors.role = 'Please select a role';
    if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!formData.agreeTerms) newErrors.agreeTerms = 'You must accept the terms of service';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);

    // Save to Mock DB in localStorage
    setTimeout(() => {
      const existingUsersStr = localStorage.getItem('users');
      const existingUsers = existingUsersStr ? JSON.parse(existingUsersStr) : [];
      
      const userExists = existingUsers.some(u => u.email === formData.email);
      if (userExists) {
        setErrors({ email: 'An account with this email already exists.' });
        setIsLoading(false);
        return;
      }

      const newUser = {
        fullName: formData.fullName,
        email: formData.email,
        organization: formData.organization,
        role: formData.role,
        password: formData.password
      };

      existingUsers.push(newUser);
      localStorage.setItem('users', JSON.stringify(existingUsers));
      
      setIsLoading(false);
      setIsSuccess(true);

      // Persist auth token and transition back to Landing page authenticated
      setTimeout(() => {
        localStorage.setItem('auth_token', 'mock_token_' + Date.now());
        setIsAuthenticated(true);
        navigate('/');
      }, 2000);
    }, 1500);
  };

  return (
    <div className="auth-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={16} /> Back to home
      </Link>
      <div className="bg-grid"></div>

      {isSuccess ? (
        <div className="success-container animate-fade-up">
          <div className="success-animation">
            <div className="checkmark-circle">
              <Check className="checkmark-icon" size={48} />
            </div>
          </div>
          <h2>Registration Successful</h2>
          <p>Your AeroPredict AI account has been successfully initialized. Preparing your fleet dashboard...</p>
          <div className="success-loader">
            <Loader2 className="animate-spin" size={24} />
          </div>
        </div>
      ) : (
        <div className="auth-container signup-container animate-fade-up">
          {/* Left Info Side */}
          <div className="auth-info-side">
            <div className="auth-info-content">
              <Link to="/" className="auth-logo">
                <Plane size={32} className="logo-icon-spin" />
                <span>AeroPredict AI</span>
              </Link>
              
              <div className="info-main">
                <h2>Join the Predictive Maintenance Era</h2>
                <p>Deploy AI-driven health monitoring systems to optimize aircraft remaining useful life (RUL) cycles.</p>
              </div>

              <div className="aviation-art">
                <div className="art-ring"></div>
                <div className="art-ring-dashed"></div>
                <div className="art-core" style={{ background: 'radial-gradient(circle, var(--color-success) 0%, var(--color-secondary) 100%)' }}></div>
              </div>
              
              <div className="info-footer">
                <p>Secure Enterprise Standard. GDPR & ISO 27001 Compliant.</p>
              </div>
            </div>
          </div>

          {/* Right Form Side */}
          <div className="auth-form-side">
            <div className="auth-form-content">
              <h3>Create Your Account</h3>
              <p className="form-sub">Start predicting aircraft turbine metrics with machine learning.</p>

              <form onSubmit={handleSignup} className="signup-form-grid">
                <div className="input-group">
                  <label htmlFor="fullName">Full Name</label>
                  <div className="input-container">
                    <User className="input-icon" size={18} />
                    <input 
                      type="text" 
                      id="fullName" 
                      className={`input-field ${errors.fullName ? 'input-error' : ''}`}
                      placeholder="John Doe" 
                      value={formData.fullName}
                      onChange={handleChange}
                    />
                  </div>
                  {errors.fullName && <span className="field-error"><AlertCircle size={12} /> {errors.fullName}</span>}
                </div>

                <div className="input-group">
                  <label htmlFor="email">Work Email</label>
                  <div className="input-container">
                    <Mail className="input-icon" size={18} />
                    <input 
                      type="email" 
                      id="email" 
                      className={`input-field ${errors.email ? 'input-error' : ''}`}
                      placeholder="johndoe@airline.com" 
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                  {errors.email && <span className="field-error"><AlertCircle size={12} /> {errors.email}</span>}
                </div>

                <div className="input-group">
                  <label htmlFor="organization">Organization</label>
                  <div className="input-container">
                    <Building className="input-icon" size={18} />
                    <input 
                      type="text" 
                      id="organization" 
                      className={`input-field ${errors.organization ? 'input-error' : ''}`}
                      placeholder="Air France / Boeing" 
                      value={formData.organization}
                      onChange={handleChange}
                    />
                  </div>
                  {errors.organization && <span className="field-error"><AlertCircle size={12} /> {errors.organization}</span>}
                </div>

                <div className="input-group">
                  <label htmlFor="role">Role / Position</label>
                  <div className="input-container">
                    <Briefcase className="input-icon" size={18} />
                    <select 
                      id="role" 
                      className={`input-field select-field ${errors.role ? 'input-error' : ''}`}
                      value={formData.role}
                      onChange={handleChange}
                    >
                      <option value="">Select Role...</option>
                      <option value="maintenance_engineer">Maintenance Engineer</option>
                      <option value="fleet_manager">Fleet Operations Manager</option>
                      <option value="aviation_researcher">Aviation Data Researcher</option>
                      <option value="executive">Operations Executive</option>
                    </select>
                  </div>
                  {errors.role && <span className="field-error"><AlertCircle size={12} /> {errors.role}</span>}
                </div>

                <div className="input-group">
                  <label htmlFor="password">Password</label>
                  <div className="input-container">
                    <Lock className="input-icon" size={18} />
                    <input 
                      type="password" 
                      id="password" 
                      className={`input-field ${errors.password ? 'input-error' : ''}`}
                      placeholder="Minimum 8 characters" 
                      value={formData.password}
                      onChange={handleChange}
                    />
                  </div>
                  {errors.password && <span className="field-error"><AlertCircle size={12} /> {errors.password}</span>}
                  
                  {/* Strength Bar */}
                  {formData.password && (
                    <div className="strength-bar-container">
                      <div 
                        className="strength-bar" 
                        style={{ 
                          width: `${(passwordStrength.score / 4) * 100}%`,
                          backgroundColor: passwordStrength.color
                        }}
                      ></div>
                      <span className="strength-text" style={{ color: passwordStrength.color }}>
                        Password Strength: {passwordStrength.text}
                      </span>
                    </div>
                  )}
                </div>

                <div className="input-group">
                  <label htmlFor="confirmPassword">Confirm Password</label>
                  <div className="input-container">
                    <Lock className="input-icon" size={18} />
                    <input 
                      type="password" 
                      id="confirmPassword" 
                      className={`input-field ${errors.confirmPassword ? 'input-error' : ''}`}
                      placeholder="Repeat password" 
                      value={formData.confirmPassword}
                      onChange={handleChange}
                    />
                  </div>
                  {errors.confirmPassword && <span className="field-error"><AlertCircle size={12} /> {errors.confirmPassword}</span>}
                </div>

                <div className="agree-terms-container">
                  <label className="remember-me">
                    <input 
                      type="checkbox" 
                      id="agreeTerms" 
                      checked={formData.agreeTerms}
                      onChange={handleChange}
                    />
                    <span style={{ fontSize: '0.8125rem' }}>I accept the <a href="#terms" className="forgot-pass">Terms of Service</a> & <a href="#privacy" className="forgot-pass">Privacy Policy</a></span>
                  </label>
                  {errors.agreeTerms && <span className="field-error" style={{ display: 'block', marginTop: '0.25rem' }}><AlertCircle size={12} /> {errors.agreeTerms}</span>}
                </div>

                <button type="submit" className="btn btn-primary btn-glow auth-submit-btn" style={{ gridColumn: 'span 2' }} disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="animate-spin" size={18} style={{ marginRight: '0.5rem' }} /> Allocating Server Resources...
                    </>
                  ) : (
                    'Create Account'
                  )}
                </button>
              </form>

              <p className="auth-footer-text" style={{ marginTop: '1.5rem' }}>
                Already have an account? <Link to="/login" className="text-secondary-link">Sign In</Link>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
