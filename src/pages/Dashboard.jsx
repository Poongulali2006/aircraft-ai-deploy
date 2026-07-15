import { useNavigate } from 'react-router-dom';
import { ShieldCheck, AlertTriangle, AlertOctagon, Layers, ArrowRight } from 'lucide-react';
import './Dashboard.css';

export default function Dashboard() {
  const navigate = useNavigate();

  const engines = [
    { id: 'ENG001', cycle: 125, status: 'Healthy', rul: '95 Cycles' },
    { id: 'ENG002', cycle: 185, status: 'Warning', rul: '28 Cycles' },
    { id: 'ENG003', cycle: 210, status: 'Critical', rul: '5 Cycles' },
    { id: 'ENG004', cycle: 90, status: 'Healthy', rul: '142 Cycles' },
    { id: 'ENG005', cycle: 165, status: 'Healthy', rul: '68 Cycles' }
  ];

  const handleViewDetails = (engineId) => {
    // Navigate to results page with engine context
    navigate(`/result?id=${engineId}`);
  };

  return (
    <div className="dashboard-page animate-fade-up">
      <div className="container">
        {/* Header Block */}
        <div className="dashboard-header">
          <h2 className="h2">Dashboard</h2>
          <p className="text-lg">Monitor aircraft engine health and predict engine life using AI.</p>
        </div>

        {/* KPI Cards Grid */}
        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-icon-wrapper primary-bg">
              <Layers size={24} className="kpi-icon" />
            </div>
            <div className="kpi-info">
              <span className="kpi-label">Total Engines</span>
              <span className="kpi-value">25</span>
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-icon-wrapper success-bg">
              <ShieldCheck size={24} className="kpi-icon" />
            </div>
            <div className="kpi-info">
              <span className="kpi-label">Healthy Engines</span>
              <span className="kpi-value">20</span>
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-icon-wrapper warning-bg">
              <AlertTriangle size={24} className="kpi-icon" />
            </div>
            <div className="kpi-info">
              <span className="kpi-label">Warning Status</span>
              <span className="kpi-value">4</span>
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-icon-wrapper danger-bg">
              <AlertOctagon size={24} className="kpi-icon" />
            </div>
            <div className="kpi-info">
              <span className="kpi-label">Critical Status</span>
              <span className="kpi-value">1</span>
            </div>
          </div>
        </div>

        {/* Engine List Table */}
        <div className="table-section">
          <div className="table-header">
            <h3>Engine Fleet Status</h3>
            <button className="btn btn-primary" onClick={() => navigate('/upload')}>
              Predict New Dataset <ArrowRight size={16} style={{ marginLeft: '0.5rem' }} />
            </button>
          </div>

          <div className="table-wrapper">
            <table className="engine-table">
              <thead>
                <tr>
                  <th>Engine ID</th>
                  <th>Current Cycle</th>
                  <th>Health Status</th>
                  <th>Remaining Life</th>
                  <th style={{ textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {engines.map((engine) => (
                  <tr key={engine.id}>
                    <td className="engine-id-cell">{engine.id}</td>
                    <td>{engine.cycle}</td>
                    <td>
                      <span className={`status-badge ${engine.status.toLowerCase()}`}>
                        {engine.status}
                      </span>
                    </td>
                    <td className="rul-cell">{engine.rul}</td>
                    <td style={{ textAlign: 'right' }}>
                      <button 
                        className="btn btn-secondary btn-table-action"
                        onClick={() => handleViewDetails(engine.id)}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
