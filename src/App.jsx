import React, { useState, useEffect } from 'react';
import { 
  Activity, ShieldAlert, Cpu, Network, Radio, 
  Map, Database, Navigation, Ambulance, Crosshair,
  Truck, Helicopter, Play, Pause, Zap
} from 'lucide-react';

function App() {
  const [simulationRunning, setSimulationRunning] = useState(true);
  const [intervention, setIntervention] = useState(null);
  const [riskScore, setRiskScore] = useState(42);
  const [semanticAlert, setSemanticAlert] = useState(null);
  const [time, setTime] = useState(0);

  // Simulation loop
  useEffect(() => {
    if (!simulationRunning) return;
    const interval = setInterval(() => {
      setTime(t => (t + 1) % 100);
      
      // Without intervention, risk increases when trains get close
      if (!intervention) {
        if (time > 60 && time < 80) {
          setRiskScore(prev => Math.min(prev + 5, 96));
          if (time === 70) {
            setSemanticAlert({
              type: 'Collision Risk',
              severity: 'CRITICAL',
              node: 'Train A-11',
              action: 'Awaiting Do-Calculus Intervention'
            });
          }
        } else {
          setRiskScore(prev => Math.max(prev - 2, 12));
          if (time > 85) setSemanticAlert(null);
        }
      } else {
        // Causal intervention effect
        setRiskScore(prev => Math.max(prev - 8, 8));
        setSemanticAlert({
          type: 'Intervention Active',
          severity: 'RESOLVED',
          node: 'Train A-11',
          action: `Applied: ${intervention}`
        });
      }
    }, 200);
    return () => clearInterval(interval);
  }, [simulationRunning, time, intervention]);

  const handleIntervention = (type) => {
    setIntervention(type);
    setTimeout(() => {
      setIntervention(null);
    }, 5000); // Effect lasts for 5 seconds
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo-container">
          <div className="logo-icon">
            <ShieldAlert color="white" size={24} />
          </div>
          <div className="logo-text">
            <h1>RailGuard-6G</h1>
            <p>Causal Digital Twin</p>
          </div>
        </div>

        <nav className="nav-menu">
          <div className="nav-item active">
            <Activity size={18} />
            <span>Command Centre</span>
          </div>
          <div className="nav-item">
            <Map size={18} />
            <span>Network Map (ST-GNN)</span>
          </div>
          <div className="nav-item">
            <Radio size={18} />
            <span>ISAC Radar Feed</span>
          </div>
          <div className="nav-item">
            <Network size={18} />
            <span>Federated Edge (MEC)</span>
          </div>
          <div className="nav-item">
            <Database size={18} />
            <span>Semantic Knowledge Base</span>
          </div>
        </nav>

        <div style={{ marginTop: 'auto' }}>
          <div className="glass-panel" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>MEC Latency</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--accent-green)', fontWeight: '600' }}>0.4 ms (URLLC)</span>
            </div>
            <div className="risk-meter">
              <div className="risk-fill" style={{ width: '4%', background: 'var(--accent-green)' }}></div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="header">
          <h2>Nationwide Predictive Surveillance</h2>
          <div className="status-badge">
            <div className="status-dot"></div>
            6G Network Active
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="dashboard-grid">
          
          {/* Top Stats */}
          <div className="glass-panel stats-card">
            <div className="stats-header">
              <span>Active Edge Nodes</span>
              <Cpu size={16} />
            </div>
            <div className="stats-value">12,408</div>
            <div className="stats-sub">
              <span style={{ color: 'var(--accent-green)' }}>+142</span> today (Informer Transformers)
            </div>
          </div>

          <div className="glass-panel stats-card">
            <div className="stats-header">
              <span>ISAC Detections (24h)</span>
              <Crosshair size={16} />
            </div>
            <div className="stats-value">843</div>
            <div className="stats-sub">
              <span>OTFS NLOS Modulations</span>
            </div>
          </div>

          <div className="glass-panel stats-card">
            <div className="stats-header">
              <span>Global Risk Score</span>
              <Activity size={16} />
            </div>
            <div className="stats-value" style={{ color: riskScore > 75 ? 'var(--accent-red)' : riskScore > 40 ? 'var(--accent-blue)' : 'var(--accent-green)' }}>
              {riskScore}%
            </div>
            <div className="stats-sub">
              <span>GraphODE Prediction Window: +10 mins</span>
            </div>
          </div>

          {/* Map Simulation */}
          <div className="glass-panel map-container">
            <div className="panel-title">
              <Navigation size={18} />
              Spatio-Temporal Graph (ST-GNN) Live
            </div>
            <svg width="100%" height="320" style={{ marginTop: '16px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
              {/* Tracks */}
              <path d="M 50,150 Q 250,50 450,150 T 850,150" className="track-line" />
              <path d="M 50,250 Q 300,300 500,200 T 850,250" className="track-line" />
              
              {/* Connections (Graph Edges) */}
              <line x1="250" y1="100" x2="300" y2="280" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
              <line x1="450" y1="150" x2="500" y2="200" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />

              {/* Train 1 */}
              <g className="train-node" transform={`translate(${50 + (time * 8)}, ${150 - Math.sin(time/20)*50})`}>
                <circle className="isac-radar" cx="0" cy="0" r="10" />
                <circle cx="0" cy="0" r="8" fill="var(--accent-blue)" />
                <text x="12" y="4" fill="white" fontSize="10">Train A-11</text>
              </g>

              {/* Train 2 (Approaching) */}
              <g className="train-node" transform={`translate(${850 - (time * 7)}, ${250 + Math.cos(time/20)*30})`}>
                <circle cx="0" cy="0" r="8" fill={riskScore > 75 ? 'var(--accent-red)' : 'var(--accent-green)'} />
                <text x="12" y="4" fill="white" fontSize="10">Train B-42</text>
              </g>

              {/* Obstacle (simulated ISAC detection) */}
              {time > 60 && time < 80 && !intervention && (
                <g transform="translate(600, 150)">
                  <circle cx="0" cy="0" r="6" fill="var(--accent-red)" />
                  <text x="-15" y="-10" fill="var(--accent-red)" fontSize="10">Obstacle</text>
                </g>
              )}
            </svg>
          </div>

          {/* Causal Intervention Panel */}
          <div className="glass-panel causal-panel">
            <div className="panel-title">
              <Zap size={18} color="var(--accent-purple)" />
              Do-Calculus Interventions
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
              Simulate causal counterfactuals (What-If scenarios)
            </p>

            <button 
              className={`intervention-btn ${intervention === 'Emergency Brake (t-5s)' ? 'active' : ''}`}
              onClick={() => handleIntervention('Emergency Brake (t-5s)')}
            >
              <span>do(Action = Brake)</span>
              <span style={{ fontSize: '0.75rem', opacity: 0.8 }}>∆ -87% Risk</span>
            </button>

            <button 
              className={`intervention-btn ${intervention === 'Reroute to Track 2' ? 'active' : ''}`}
              onClick={() => handleIntervention('Reroute to Track 2')}
            >
              <span>do(Track = Switch)</span>
              <span style={{ fontSize: '0.75rem', opacity: 0.8 }}>∆ -99% Risk</span>
            </button>

            <button 
              className={`intervention-btn ${intervention === 'Throttle Down (-40%)' ? 'active' : ''}`}
              onClick={() => handleIntervention('Throttle Down (-40%)')}
            >
              <span>do(Velocity = -40%)</span>
              <span style={{ fontSize: '0.75rem', opacity: 0.8 }}>∆ -42% Risk</span>
            </button>

            {/* Semantic Alert Box */}
            {semanticAlert && (
              <div className="alert-box">
                <ShieldAlert className="alert-icon" size={24} />
                <div className="alert-content">
                  <h4>{semanticAlert.type}</h4>
                  <p><strong>Node:</strong> {semanticAlert.node}</p>
                  <p><strong>Status:</strong> {semanticAlert.action}</p>
                  <div className="semantic-tag">ToSC Compressed Alert</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Resource Allocation */}
        <div className="glass-panel">
          <div className="panel-title">
            <Network size={18} />
            Automated Response Orchestration (NDRF)
          </div>
          <div className="resource-grid">
            <div className={`resource-card ${riskScore > 75 ? 'dispatched' : ''}`}>
              <div className="resource-icon">
                <Helicopter size={18} />
              </div>
              <div className="resource-info">
                <h5>Drone Fleet Alpha</h5>
                <p>{riskScore > 75 ? 'En Route (ETA 4m)' : 'Standby'}</p>
              </div>
            </div>

            <div className={`resource-card ${riskScore > 85 ? 'dispatched' : ''}`}>
              <div className="resource-icon">
                <Ambulance size={18} />
              </div>
              <div className="resource-info">
                <h5>Medical Unit 4</h5>
                <p>{riskScore > 85 ? 'Dispatched' : 'Standby'}</p>
              </div>
            </div>

            <div className={`resource-card ${riskScore > 90 ? 'dispatched' : ''}`}>
              <div className="resource-icon">
                <Truck size={18} />
              </div>
              <div className="resource-info">
                <h5>NDRF Heavy Team</h5>
                <p>{riskScore > 90 ? 'Dispatched' : 'Standby'}</p>
              </div>
            </div>

            <div className="resource-card">
              <div className="resource-icon" style={{ background: 'rgba(255,255,255,0.05)' }}>
                <Activity size={18} />
              </div>
              <div className="resource-info">
                <h5>Local Police</h5>
                <p>Alert Pending</p>
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}

export default App;
