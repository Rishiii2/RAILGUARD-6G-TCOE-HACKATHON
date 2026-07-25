import React, { useState, useEffect } from 'react';
import { 
  Activity, ShieldAlert, Cpu, Network, Radio, 
  Map, Database, Navigation, Ambulance, Crosshair,
  Truck, Helicopter, Play, Pause, Zap, CheckCircle, Clock, Server, Terminal, ShieldCheck
} from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('command');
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
    }, 5000);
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
          <div 
            className={`nav-item ${activeTab === 'command' ? 'active' : ''}`}
            onClick={() => setActiveTab('command')}
          >
            <Activity size={18} />
            <span>Command Centre</span>
          </div>
          <div 
            className={`nav-item ${activeTab === 'map' ? 'active' : ''}`}
            onClick={() => setActiveTab('map')}
          >
            <Map size={18} />
            <span>Network Map (ST-GNN)</span>
          </div>
          <div 
            className={`nav-item ${activeTab === 'radar' ? 'active' : ''}`}
            onClick={() => setActiveTab('radar')}
          >
            <Radio size={18} />
            <span>ISAC Radar Feed</span>
          </div>
          <div 
            className={`nav-item ${activeTab === 'mec' ? 'active' : ''}`}
            onClick={() => setActiveTab('mec')}
          >
            <Network size={18} />
            <span>Federated Edge (MEC)</span>
          </div>
          <div 
            className={`nav-item ${activeTab === 'knowledge' ? 'active' : ''}`}
            onClick={() => setActiveTab('knowledge')}
          >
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
          <h2>
            {activeTab === 'command' && 'Nationwide Predictive Surveillance'}
            {activeTab === 'map' && 'Spatio-Temporal Graph Topology'}
            {activeTab === 'radar' && '6G ISAC Doppler Waveform Analysis'}
            {activeTab === 'mec' && 'Hierarchical Federated Learning Cluster'}
            {activeTab === 'knowledge' && 'Task-Oriented Semantic Decoder Logs'}
          </h2>
          <div className="status-badge">
            <div className="status-dot"></div>
            6G Network Active
          </div>
        </header>

        {/* TAB 1: COMMAND CENTRE */}
        {activeTab === 'command' && (
          <>
            <div className="dashboard-grid">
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

              <div className="glass-panel map-container">
                <div className="panel-title">
                  <Navigation size={18} />
                  Spatio-Temporal Graph (ST-GNN) Live
                </div>
                <svg width="100%" height="320" style={{ marginTop: '16px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
                  <path d="M 50,150 Q 250,50 450,150 T 850,150" className="track-line" />
                  <path d="M 50,250 Q 300,300 500,200 T 850,250" className="track-line" />
                  <line x1="250" y1="100" x2="300" y2="280" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
                  <line x1="450" y1="150" x2="500" y2="200" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />

                  <g className="train-node" transform={`translate(${50 + (time * 8)}, ${150 - Math.sin(time/20)*50})`}>
                    <circle className="isac-radar" cx="0" cy="0" r="10" />
                    <circle cx="0" cy="0" r="8" fill="var(--accent-blue)" />
                    <text x="12" y="4" fill="white" fontSize="10">Train A-11</text>
                  </g>

                  <g className="train-node" transform={`translate(${850 - (time * 7)}, ${250 + Math.cos(time/20)*30})`}>
                    <circle cx="0" cy="0" r="8" fill={riskScore > 75 ? 'var(--accent-red)' : 'var(--accent-green)'} />
                    <text x="12" y="4" fill="white" fontSize="10">Train B-42</text>
                  </g>

                  {time > 60 && time < 80 && !intervention && (
                    <g transform="translate(600, 150)">
                      <circle cx="0" cy="0" r="6" fill="var(--accent-red)" />
                      <text x="-15" y="-10" fill="var(--accent-red)" fontSize="10">Obstacle</text>
                    </g>
                  )}
                </svg>
              </div>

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
          </>
        )}

        {/* TAB 2: NETWORK MAP (ST-GNN) */}
        {activeTab === 'map' && (
          <div className="glass-panel" style={{ minHeight: '600px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>Spatio-Temporal Adjacency Matrix & Kinematics</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Graph Convolutional processing across 4 active regional corridors</p>
              </div>
              <span className="status-badge" style={{ background: 'rgba(59,130,246,0.1)', color: 'var(--accent-blue)', borderColor: 'rgba(59,130,246,0.3)' }}>
                GraphODE Solver: Converged
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div style={{ background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                <h4 style={{ color: 'var(--accent-blue)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Navigation size={18} /> Corridor A: Western Express
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                  <strong>Node Density:</strong> 42 Active Express Trains<br />
                  <strong>Spatial Dependency (GCN):</strong> 0.89 Weight Correlation<br />
                  <strong>Temporal Drift (GRU):</strong> ±0.02 ms variance<br />
                  <strong>Obstacle Collision Probability:</strong> <span style={{ color: 'var(--accent-green)' }}>0.012% (Nominal)</span>
                </p>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                <h4 style={{ color: 'var(--accent-purple)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Navigation size={18} /> Corridor B: Konkan Ghat Section
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                  <strong>Node Density:</strong> 18 Freight & Passenger Trains<br />
                  <strong>Spatial Dependency (GCN):</strong> 0.94 (High Geohazard Zone)<br />
                  <strong>Temporal Drift (GRU):</strong> ±0.05 ms variance<br />
                  <strong>Obstacle Collision Probability:</strong> <span style={{ color: riskScore > 70 ? 'var(--accent-red)' : 'var(--accent-green)' }}>{riskScore > 70 ? '84.5% (Alert Active)' : '1.4% (Nominal)'}</span>
                </p>
              </div>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '20px', borderRadius: '12px', flexGrow: 1 }}>
              <h4 style={{ marginBottom: '12px', fontSize: '0.95rem', color: 'var(--text-secondary)' }}>Live Graph Embeddings (Layer-3 Attention Weights)</h4>
              <div style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: '#94a3b8', background: '#000', padding: '16px', borderRadius: '8px', overflowX: 'auto', lineHeight: '1.5' }}>
                [ST-GNN Tensor Output]<br />
                Node_01 (Train_A11) &lt;--&gt; Node_02 (Track_Sector_4): w=0.982, dist=1420m, v_rel=-42.3 km/h<br />
                Node_02 (Track_Sector_4) &lt;--&gt; Node_03 (Landslide_Sensor_9): w=0.871, status=STABLE<br />
                Node_04 (Train_B42) &lt;--&gt; Node_05 (MEC_Tower_6G_8): w=0.995, SNR=38dB, BER=1e-9<br />
                &gt;&gt; Graph Neural ODE step computation complete in 1.2ms.
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ISAC RADAR FEED */}
        {activeTab === 'radar' && (
          <div className="glass-panel" style={{ minHeight: '600px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>6G OTFS Waveform Sensing Metrics</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Joint Source-Channel Sensing in Delay-Doppler Domain</p>
              </div>
              <span className="status-badge" style={{ background: 'rgba(16,185,129,0.1)', color: 'var(--accent-green)', borderColor: 'rgba(16,185,129,0.3)' }}>
                Carrier Freq: 28 GHz (mmWave)
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Range Resolution</span>
                <div style={{ fontSize: '1.8rem', fontWeight: '700', marginTop: '8px', color: 'var(--accent-blue)' }}>0.15 m</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Doppler Velocity Tolerance</span>
                <div style={{ fontSize: '1.8rem', fontWeight: '700', marginTop: '8px', color: 'var(--accent-purple)' }}>± 500 km/h</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>NLOS Obstacle Penetration</span>
                <div style={{ fontSize: '1.8rem', fontWeight: '700', marginTop: '8px', color: 'var(--accent-green)' }}>99.4 %</div>
              </div>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.4)', padding: '24px', borderRadius: '12px', border: '1px solid var(--border-color)', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
              <Radio size={48} color="var(--accent-blue)" style={{ marginBottom: '16px', animation: 'pulse 2s infinite' }} />
              <h4 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>Delay-Doppler Scatter Plot Live Stream</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', maxWidth: '500px', textAlign: 'center', lineHeight: '1.5' }}>
                OTFS modulation transforms time-varying fading channels into a static 2D grid. Track curvature and physical obstacles are identified by analyzing echo delay and Doppler frequency shifts simultaneously.
              </p>
            </div>
          </div>
        )}

        {/* TAB 4: FEDERATED EDGE (MEC) */}
        {activeTab === 'mec' && (
          <div className="glass-panel" style={{ minHeight: '600px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>Hierarchical Federated Learning Cluster</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>FedProx Aggregation Protocol across Edge Stations</p>
              </div>
              <span className="status-badge" style={{ background: 'rgba(139,92,246,0.1)', color: 'var(--accent-purple)', borderColor: 'rgba(139,92,246,0.3)' }}>
                Global Epoch: #428
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { name: 'MEC Station Alpha (Mumbai Central)', nodes: 342, loss: '0.0142', status: 'Synced', ping: '0.3ms' },
                { name: 'MEC Station Beta (Surat Junction)', nodes: 218, loss: '0.0185', status: 'Synced', ping: '0.4ms' },
                { name: 'MEC Station Gamma (Vadodara Edge)', nodes: 195, loss: '0.0159', status: 'Aggregating...', ping: '0.5ms' },
                { name: 'MEC Station Delta (Ahmedabad Hub)', nodes: 410, loss: '0.0131', status: 'Synced', ping: '0.2ms' },
              ].map((server, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.03)', padding: '16px 20px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Server size={20} color="var(--accent-blue)" />
                    <div>
                      <h5 style={{ fontSize: '0.95rem', marginBottom: '2px' }}>{server.name}</h5>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Connected Trains: {server.nodes} | Model Loss: {server.loss}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Latency: {server.ping}</span>
                    <span style={{ padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: '600', background: server.status === 'Synced' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)', color: server.status === 'Synced' ? 'var(--accent-green)' : 'var(--accent-red)' }}>
                      {server.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: SEMANTIC KNOWLEDGE BASE */}
        {activeTab === 'knowledge' && (
          <div className="glass-panel" style={{ minHeight: '600px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>Task-Oriented Semantic Decoder (ToSC)</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Joint Source-Channel Coding for Extremely Degraded Channels</p>
              </div>
              <span className="status-badge" style={{ background: 'rgba(59,130,246,0.1)', color: 'var(--accent-blue)', borderColor: 'rgba(59,130,246,0.3)' }}>
                Compression Ratio: 99.2%
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', flexGrow: 1 }}>
              <div style={{ background: 'rgba(0,0,0,0.4)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column' }}>
                <h4 style={{ fontSize: '0.95rem', color: 'var(--accent-purple)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Terminal size={16} /> Raw Sensor Bitstream (Traditional 5G/4G)
                </h4>
                <div style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: '#64748b', background: '#050505', padding: '16px', borderRadius: '8px', flexGrow: 1, wordBreak: 'break-all', lineHeight: '1.4' }}>
                  01001000 01100101 01100001 01110110 01111001 00100000 01110010 01100001 01101001 01101110 00100000 01100100 01100101 01110100 01100101 01100011 01110100 01100101 01100100 00101110 00100000 01010110 01101001 01100100 01100101 01101111 00100000 01100110 01100101 01100101 01100100 00100000 01101100 01100001 01100111 00100000 00110100 00110000 00110000 01101101 01110011 00101110...
                  <br /><br />
                  <span style={{ color: 'var(--accent-red)' }}>[ERROR: Packet drop rate &gt; 80%. Video stream frozen. Bandwidth exceeded.]</span>
                </div>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.4)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column' }}>
                <h4 style={{ fontSize: '0.95rem', color: 'var(--accent-green)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ShieldCheck size={16} /> Semantic Vector Transmission (6G ToSC)
                </h4>
                <div style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: '#cbd5e1', background: '#050505', padding: '16px', borderRadius: '8px', flexGrow: 1, lineHeight: '1.6' }}>
                  &gt; Extracted Semantic Basis: [ENTITY: Train_A11, EVENT: Obstacle_Detected, CONFIDENCE: 0.94]<br />
                  &gt; Transmitted Payload Size: 48 bytes (vs 4.2 MB raw)<br />
                  &gt; Channel Status: Severe SNR degradation (-5 dB)<br />
                  &gt; Decoder Reconstruction: <span style={{ color: 'var(--accent-green)', fontWeight: '600' }}>SUCCESS</span><br /><br />
                  <span style={{ color: '#fff', background: 'rgba(16,185,129,0.2)', padding: '4px 8px', borderRadius: '4px' }}>
                    ACTION EXECUTED: HALT COMMAND BROADCASTED TO ALL TRAINS IN 5KM RADIUS.
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

export default App;
