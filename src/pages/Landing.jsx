import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Cpu, 
  ShieldAlert, 
  Activity, 
  Settings, 
  Database, 
  ChevronRight, 
  ArrowRight,
  Gauge,
  Clock,
  Sparkles
} from 'lucide-react';
import './Landing.css';

// Counter component for animated statistics
function Counter({ value, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const end = parseInt(value.replace(/[^0-9]/g, ''));
    const isFloat = value.includes('.');
    const floatVal = isFloat ? parseFloat(value) : null;
    
    if (end === 0) return;
    
    const startTime = performance.now();

    const updateCount = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out quad
      const easeProgress = progress * (2 - progress);
      
      if (isFloat && floatVal !== null) {
        const current = (easeProgress * floatVal).toFixed(1);
        setCount(current);
      } else {
        const current = Math.floor(easeProgress * end);
        setCount(current);
      }

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      }
    };

    requestAnimationFrame(updateCount);
  }, [hasStarted, value, duration]);

  return <span ref={elementRef}>{count}{suffix}</span>;
}

export default function Landing() {
  const [activeStep, setActiveStep] = useState(0);
  
  // Simulated background particle positions
  const particles = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    x: Math.random() * 2 - 1,
    y: Math.random() * 2 - 1,
    delay: `${Math.random() * 5}s`,
    duration: `${8 + Math.random() * 10}s`
  }));

  return (
    <div className="landing-page">
      {/* Background Subtle Elements */}
      <div className="bg-grid"></div>
      <div className="bg-particles">
        {particles.map(p => (
          <div 
            key={p.id}
            className="engine-particle"
            style={{
              '--x': p.x,
              '--y': p.y,
              left: `${50 + p.x * 40}%`,
              top: `${50 + p.y * 40}%`,
              animation: `floatParticle ${p.duration} linear infinite`,
              animationDelay: p.delay
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content animate-fade-up">
            <div className="badge animate-slide-in">
              <Sparkles size={14} className="badge-icon" />
              <span>Enterprise Predictive ML Model v4.2</span>
            </div>
            <h1 className="h1 hero-title">
              Predict Aircraft Engine Failures <span className="gradient-text">Before They Happen.</span>
            </h1>
            <p className="text-lg hero-subtitle">
              AeroPredict AI uses Machine Learning and NASA engine sensor data to estimate Remaining Useful Life (RUL), helping airlines reduce maintenance costs, improve safety, and prevent unexpected failures.
            </p>
            <div className="hero-actions">
              <Link to="/signup" className="btn btn-primary btn-glow">Get Started <ArrowRight size={16} style={{ marginLeft: '0.5rem' }} /></Link>
              <a href="#features" className="btn btn-secondary">Learn More</a>
            </div>
          </div>

          <div className="hero-visual animate-fade-up delay-200">
            <div className="engine-animation-wrapper">
              <div className="engine-container">
                <div className="engine-ring-2"></div>
                <div className="engine-ring-1"></div>
                <div className="engine-core">
                  <div className="engine-blade-glow"></div>
                </div>
                {/* Simulated blades */}
                {Array.from({ length: 12 }).map((_, i) => (
                  <div 
                    key={i} 
                    className="engine-blade" 
                    style={{ transform: `rotate(${i * 30}deg)` }}
                  />
                ))}
              </div>

              {/* Floating Cards */}
              <div className="floating-card health-card animate-float">
                <Activity className="card-icon success" />
                <div className="card-details">
                  <span className="card-label">Engine Health</span>
                  <span className="card-value">98.4%</span>
                </div>
              </div>

              <div className="floating-card rul-card animate-float delay-100">
                <Clock className="card-icon accent" />
                <div className="card-details">
                  <span className="card-label">Remaining Life</span>
                  <span className="card-value">127 Cycles</span>
                </div>
              </div>

              <div className="floating-card status-card animate-float delay-200">
                <Gauge className="card-icon warning" />
                <div className="card-details">
                  <span className="card-label">Status</span>
                  <span className="card-value status-healthy">Healthy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="trusted-section">
        <div className="container">
          <p className="trusted-title">Trusted AI for Predictive Aircraft Maintenance</p>
          <div className="logo-grid">
            <div className="logo-placeholder"><span>AIRLINE GLOBE</span></div>
            <div className="logo-placeholder"><span>AERO MAINTENANCE</span></div>
            <div className="logo-placeholder"><span>NASA RESEARCH</span></div>
            <div className="logo-placeholder"><span>AVIA LOGIC</span></div>
            <div className="logo-placeholder"><span>TECH ENGINE</span></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="h2">Engineered for Aviation Reliability</h2>
            <p className="text-lg">State-of-the-art predictive algorithms built to keep your fleet safe and efficient.</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <Clock className="feature-icon" />
              <h3>Predict Remaining Useful Life</h3>
              <p>Accurately estimate remaining flight cycles of aircraft engines using NASA-proven dataset algorithms.</p>
            </div>
            <div className="feature-card">
              <Activity className="feature-icon" />
              <h3>Monitor Engine Health</h3>
              <p>Continuous real-time evaluation of thermal efficiency, pressure ratio, and vibrations.</p>
            </div>
            <div className="feature-card">
              <Database className="feature-icon" />
              <h3>Analyze Sensor Data</h3>
              <p>Process over 21 critical sensor measurements simultaneously, including bypass ratio and fuel flow.</p>
            </div>
            <div className="feature-card">
              <Cpu className="feature-icon" />
              <h3>AI Maintenance Recommendations</h3>
              <p>Get automated diagnostic reports detailing which subsystem requires attention and when.</p>
            </div>
            <div className="feature-card">
              <TrendingUp className="feature-icon" />
              <h3>Interactive Analytics Dashboard</h3>
              <p>Visualize sensor degradation charts, fleet status overview, and cycle wear curves.</p>
            </div>
            <div className="feature-card">
              <ShieldAlert className="feature-icon" />
              <h3>Real-Time Alerts</h3>
              <p>Instantly alert maintenance crews of anomalous sensor behavior before takeoff.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="how-section">
        <div className="container">
          <div className="section-header">
            <h2 className="h2">How It Works</h2>
            <p className="text-lg">Simple integration workflow designed for existing airline engineering operations.</p>
          </div>

          <div className="timeline-container">
            <div className="timeline-line">
              <div className="timeline-progress" style={{ width: `${(activeStep / 4) * 100}%` }}></div>
            </div>
            
            <div className="timeline-steps">
              {[
                { title: 'Upload Sensor Data', desc: 'Securely upload engine run-to-failure sensor streams.' },
                { title: 'AI Processes Data', desc: 'Our deep learning models filter noise and detect anomalies.' },
                { title: 'Predict RUL', desc: 'Calculates the remaining useful cycles of the turbine.' },
                { title: 'Recommendation', desc: 'Prescribes precise maintenance actions to engineering.' },
                { title: 'Prevent Failure', desc: 'Schedule maintenance efficiently and avoid delays.' }
              ].map((step, index) => (
                <div 
                  key={index} 
                  className={`timeline-step ${index <= activeStep ? 'active' : ''}`}
                  onClick={() => setActiveStep(index)}
                >
                  <div className="step-number">{index + 1}</div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="stats-section">
        <div className="container stats-grid">
          <div className="stat-item">
            <h3><Counter value="1250" suffix="+" /></h3>
            <p>Aircraft Engines Monitored</p>
          </div>
          <div className="stat-item">
            <h3><Counter value="99.2" suffix="%" /></h3>
            <p>Prediction Accuracy</p>
          </div>
          <div className="stat-item">
            <h3><Counter value="15" suffix="M+" /></h3>
            <p>Sensor Readings Processed</p>
          </div>
          <div className="stat-item">
            <h3><Counter value="28" suffix="%" /></h3>
            <p>Maintenance Cost Reduction</p>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="cta-section">
        <div className="container cta-container">
          <h2 className="h2 cta-title">Start Predicting Engine Failures with AI</h2>
          <p className="text-lg cta-subtitle">Empower your maintenance engineers with actionable predictive insights today.</p>
          <div className="cta-actions">
            <Link to="/signup" className="btn btn-primary btn-glow">Create Account</Link>
            <a href="#features" className="btn btn-outline-white">Learn More</a>
          </div>
        </div>
      </section>
    </div>
  );
}
