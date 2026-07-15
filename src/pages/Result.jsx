import { useEffect } from 'react';
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, AlertTriangle, AlertCircle, Sparkles } from 'lucide-react';
import './Result.css';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";


export default function Result() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();

const prediction = location.state;

useEffect(() => {
  if (!prediction) {
    navigate("/upload");
  }
}, [prediction, navigate]);

if (!prediction) return null;
  
  const engineId = searchParams.get('id') || 'ENG001';
  const remaining = prediction.remaining_cycles;
const health = prediction.health;
const risk = prediction.risk;

let score = "95%";
let recommendation = "";
let aiSummary = "";

if (risk === "Low") {
  score = "96%";
  recommendation =
    "Engine is operating normally. Continue scheduled maintenance.";
  aiSummary =
    "AI analysis indicates healthy engine performance with no critical anomalies detected.";
} else if (risk === "Medium") {
  score = "72%";
  recommendation =
    "Maintenance should be scheduled soon to avoid future failures.";
  aiSummary =
    "The AI model detected moderate degradation in engine sensor readings.";
} else {
  score = "35%";
  recommendation =
    "Immediate inspection recommended before further operation.";
  aiSummary =
    "The AI model predicts high failure risk. Immediate maintenance is recommended.";
}

const data = {
  id: "Uploaded Engine",
  cycle: "Latest",
  health,
  score,
  rul: `${remaining} Cycles`,
  risk,
  recommendation,
  aiSummary,
  chartPoints: [
    { c: 0, r: remaining + 60 },
    { c: 20, r: remaining + 40 },
    { c: 40, r: remaining + 20 },
    { c: 60, r: remaining }
  ]
};

  
 const getRiskIcon = () => {
  switch ((data.risk || "").toLowerCase()) {
    case "low":
      return <CheckCircle2 size={24} className="risk-icon text-success" />;

    case "medium":
      return <AlertTriangle size={24} className="risk-icon text-warning" />;

    case "high":
      return <AlertCircle size={24} className="risk-icon text-danger" />;

    default:
      return <CheckCircle2 size={24} className="risk-icon text-success" />;
  }
};

  return (
    <div className="result-page animate-fade-up">
      <div className="container">
        {/* Back Link */}
        <button className="back-btn" onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={16} /> Back to Dashboard
        </button>

        <div className="result-header">
          <h2 className="h2">Prediction Result</h2>
          <p className="text-lg">AI-estimated remaining useful life and diagnostics report.</p>
        </div>

        {/* Prediction Main Card */}
        <div className={`result-card-main border-${(data.risk || "low").toLowerCase()}`}>
          <div className="card-header">
            <div className="engine-meta">
              <span className="meta-label">Engine ID</span>
              <span className="meta-value">{data.id}</span>
            </div>
            <div className="risk-badge-wrapper">
              {getRiskIcon()}
              <span className={`risk-badge-text text-${(data.risk || "low").toLowerCase()}`}>
                {data.risk}
              </span>
            </div>
          </div>

          <div className="grid-details-metrics">
            <div className="metric-box">
              <span className="metric-label">Current Cycle</span>
              <span className="metric-val">{data.cycle}</span>
            </div>
            
            <div className="metric-box">
              <span className="metric-label">Engine Health</span>
              <span className="metric-val">{data.health}</span>
            </div>

            <div className="metric-box">
              <span className="metric-label">Health Score</span>
              <span className="metric-val">{data.score}</span>
            </div>

            <div className="metric-box">
              <span className="metric-label">Remaining Useful Life</span>
              <span className="metric-val highlight-val">{data.rul}</span>
            </div>
          </div>

          <div className="recommendation-box">
            <span className="rec-title">Maintenance Recommendation:</span>
            <p className="rec-text">{data.recommendation}</p>
          </div>
        </div>

        {/* Chart Section */}

<div className="chart-section">

  <h3>Remaining Useful Life Trend</h3>

  <p className="chart-subtitle">
    Sensor Wear Projection
  </p>

  <div
    style={{
      width: "100%",
      height: "350px",
      background: "#ffffff",
      borderRadius: "15px",
      padding: "20px"
    }}
  >

    <ResponsiveContainer width="100%" height="100%">

      <LineChart data={data.chartPoints}>

        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="c" />

        <YAxis />

        <Tooltip />

        <Line
          type="monotone"
          dataKey="r"
          stroke="#2563eb"
          strokeWidth={3}
          dot={{ r: 5 }}
        />

      </LineChart>

    </ResponsiveContainer>

  </div>

</div>
        {/* AI Summary Card */}
        <div className="ai-summary-card">
          <div className="ai-summary-title">
            <Sparkles size={18} className="ai-spark-icon" />
            <h3>AI Summary</h3>
          </div>
          <p className="ai-summary-text">{data.aiSummary}</p>
        </div>
      </div>
    </div>
  );
}
