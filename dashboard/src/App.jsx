import React, { useState, useMemo } from 'react';
import { 
  ShieldAlert, Activity, DollarSign, CreditCard,
  TrendingDown, TrendingUp, AlertTriangle, ShieldCheck, MapIcon, Clock, Filter, Sliders
} from 'lucide-react';

import { kpiBaseData, hourlyBehaviorData, merchantData, recentAlerts, liveAnomalies, geoMarkers } from './data';

function App() {
  const [filter, setFilter] = useState('Last 24 Hours');
  const [txLimit, setTxLimit] = useState(5000);
  const [strictness, setStrictness] = useState(50);
  const [sensitivity, setSensitivity] = useState(50);

  const simulatedImpact = useMemo(() => {
    const fraudReductionFactor = (strictness / 100) * 0.4 + (sensitivity / 100) * 0.4 + (10000 - txLimit)/10000 * 0.2;
    const costFactor = (strictness / 100) * 0.7 + (sensitivity / 100) * 0.3; 
    const newFraudRate = Math.max(0.1, kpiBaseData.baseFraudRate * (1 - fraudReductionFactor)).toFixed(2);
    const newLoss = Math.floor(kpiBaseData.baseFraudLoss * (1 - fraudReductionFactor));
    const opsCostIncrease = Math.floor(120000 * costFactor * 1.5);

    return { 
      rate: newFraudRate, 
      loss: newLoss, 
      costIncrease: opsCostIncrease, 
      reduction: (kpiBaseData.baseFraudRate - newFraudRate).toFixed(2)
    };
  }, [txLimit, strictness, sensitivity]);

  const maxHourVal = Math.max(...hourlyBehaviorData.map(d => d.normal + d.fraud * 10));

  return (
    <div className="dashboard-container">
      <div className="header">
        <div>
          <h1>Fraud Detection & Risk Analytics</h1>
          <p className="header-subtitle">Real-time anomaly monitoring & rules simulation engine.</p>
        </div>
        <div>
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#e6edf3', borderRadius: '8px' }}
          >
            <option>Last 24 Hours</option>
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
          </select>
        </div>
      </div>

      <div className="kpi-grid">
        <div className="glass-card">
          <h3 className="metric-title"><CreditCard size={18} /> Transactions Monitored</h3>
          <div className="metric-value">{kpiBaseData.totalTransactions.toLocaleString()}</div>
          <div className="metric-change positive"><ShieldCheck size={16} /> Models Active</div>
        </div>

        <div className="glass-card" style={{ borderColor: 'rgba(248, 81, 73, 0.3)'}}>
          <h3 className="metric-title"><AlertTriangle size={18} color="#f85149" /> Global Fraud Rate</h3>
          <div className="metric-value" style={{ color: '#f85149' }}>{simulatedImpact.rate}%</div>
          <div className="metric-change negative"><TrendingDown size={16} /> Base is {kpiBaseData.baseFraudRate}%</div>
        </div>

        <div className="glass-card">
          <h3 className="metric-title"><DollarSign size={18} /> Projected Fraud Loss</h3>
          <div className="metric-value">${(simulatedImpact.loss / 1000).toFixed(1)}k</div>
          <div className="metric-change positive">Reduced by ${((kpiBaseData.baseFraudLoss - simulatedImpact.loss)/1000).toFixed(1)}k</div>
        </div>
      </div>

      <div className="glass-card" style={{ marginBottom: '2rem', borderTop: '4px solid #ab7df8' }}>
        <h3 className="metric-title" style={{ marginBottom: '1rem', color: '#ab7df8' }}>
          <Sliders size={18}/> Fraud Prevention Simulator (Live Impact)
        </h3>
        <p style={{ fontSize: '0.85rem', color: '#7d8590', marginBottom: '1.5rem' }}>
          Adjust constraints below to simulate the trade-off between shutting down fraud and the resulting operational friction costs.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
              <span>Transaction Limit Check</span>
              <span style={{ color: '#e6edf3', fontWeight: 'bold' }}>${txLimit}</span>
            </div>
            <input type="range" min="1000" max="10000" step="500" value={txLimit} onChange={e => setTxLimit(Number(e.target.value))} style={{ width: '100%', accentColor: '#ab7df8' }} />
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
              <span>Verification Strictness</span>
              <span style={{ color: '#e6edf3', fontWeight: 'bold' }}>{strictness}%</span>
            </div>
            <input type="range" min="0" max="100" value={strictness} onChange={e => setStrictness(Number(e.target.value))} style={{ width: '100%', accentColor: '#ab7df8' }} />
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
              <span>Model Sensitivity</span>
              <span style={{ color: '#e6edf3', fontWeight: 'bold' }}>{sensitivity}%</span>
            </div>
            <input type="range" min="0" max="100" value={sensitivity} onChange={e => setSensitivity(Number(e.target.value))} style={{ width: '100%', accentColor: '#ab7df8' }} />
          </div>
        </div>

        <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(0,0,0,0.3)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between' }}>
          <div>
            <span style={{ fontSize: '0.85rem', color: '#7d8590' }}>Simulated Fraud Drop</span><br/>
            <span style={{ fontWeight: 'bold', color: '#2ea043', fontSize: '1.25rem' }}>-{simulatedImpact.reduction}%</span>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '0.85rem', color: '#7d8590' }}>Ops Cost Increase (Friction)</span><br/>
            <span style={{ fontWeight: 'bold', color: '#f85149', fontSize: '1.25rem' }}>+${(simulatedImpact.costIncrease / 1000).toFixed(1)}k</span>
          </div>
        </div>
      </div>

      <div className="charts-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="glass-card">
          <h3 className="metric-title" style={{ marginBottom: '1.5rem' }}><Clock size={18}/> Time-Based Behavior (12AM - 4AM Spike)</h3>
          <div style={{ height: 300, width: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '0.5rem', paddingBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
             {hourlyBehaviorData.map((d, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', flex: 1, alignItems: 'center' }}>
                   <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '240px', width: '100%', alignItems: 'center', gap: '2px' }}>
                      <div style={{ width: '80%', background: '#f85149', borderRadius: '4px 4px 0 0', height: `${(d.fraud*10 / maxHourVal) * 100}%`, minHeight: '4px' }} title={`Fraud: ${d.fraud}`}></div>
                      <div style={{ width: '80%', background: '#2f81f7', height: `${(d.normal / maxHourVal) * 100}%`, minHeight: '4px' }} title={`Normal: ${d.normal}`}></div>
                   </div>
                   <span style={{ fontSize: '0.7rem', color: '#7d8590', marginTop: '10px', transform: 'rotate(-45deg)' }}>{d.hour}</span>
                </div>
             ))}
          </div>
        </div>

        <div className="glass-card">
          <h3 className="metric-title" style={{ marginBottom: '1rem' }}><MapIcon size={18}/> Geo-Based Anomaly Map</h3>
          <div style={{ height: 320, width: '100%', position: 'relative', background: 'rgba(0,0,0,0.3)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
             <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0.1, background: 'url(https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg) center/cover' }}></div>
             {geoMarkers.map((gm, i) => (
                <div key={i} style={{ position: 'absolute', top: `${50 - (gm.coordinates[1])}%`, left: `${50 + (gm.coordinates[0]/2)}%`, width: `${gm.size*2}px`, height: `${gm.size*2}px`, background: gm.color, borderRadius: '50%', boxShadow: `0 0 10px ${gm.color}`, transform: 'translate(-50%, -50%)', zIndex: 10 }}></div>
             ))}
             <ul style={{ position: 'absolute', bottom: '10px', left: '10px', fontSize: '0.75rem', color: '#7d8590', listStyle: 'none', padding: 0 }}>
               {geoMarkers.map((gm, i) => <li key={i}><span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: gm.color, marginRight: '4px' }}></span>{gm.name}</li>)}
             </ul>
          </div>
        </div>
      </div>

      <div className="charts-grid" style={{ gridTemplateColumns: '2fr 1fr' }}>
        <div className="glass-card">
          <h3 className="metric-title" style={{ marginBottom: '1.5rem' }}><ShieldAlert size={18}/> High-Risk Customer Stream</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Customer ID</th>
                  <th>Risk Score (0-100)</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentAlerts.map(alert => {
                  let color = '#2ea043';
                  if(alert.riskScore > 30) color = '#d29922';
                  if(alert.riskScore > 70) color = '#f85149';
                  return (
                  <tr key={alert.id}>
                    <td style={{ fontFamily: 'monospace', color: '#8b929e' }}>{alert.id}</td>
                    <td>{alert.customerId}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ width: '25px', color, fontWeight: 'bold' }}>{alert.riskScore}</span>
                        <div style={{ height: '6px', width: '60px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${alert.riskScore}%`, background: color }} />
                        </div>
                      </div>
                    </td>
                    <td style={{ fontWeight: '600' }}>{alert.amount}</td>
                    <td>
                      <span className={`badge`} style={{ background: `${color}22`, color: color, border: `1px solid ${color}55` }}>{alert.status}</span>
                    </td>
                  </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-card">
          <h3 className="metric-title" style={{ marginBottom: '1.5rem' }}><Filter size={18}/> Rule Engine Logic Feed</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {liveAnomalies.map((anom, i) => (
              <div key={i} style={{ padding: '0.75rem', background: 'rgba(0,0,0,0.2)', borderLeft: `3px solid ${anom.severity === 'Critical' ? '#f85149' : '#d29922'}`, borderRadius: '0 4px 4px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#7d8590', marginBottom: '0.25rem' }}>
                  <span>{anom.time} | {anom.region}</span>
                  <span style={{ color: anom.severity === 'Critical' ? '#f85149' : '#d29922' }}>{anom.severity}</span>
                </div>
                <div style={{ fontSize: '0.85rem', fontWeight: '500', color: '#e6edf3' }}>System Flag: {anom.rule}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
