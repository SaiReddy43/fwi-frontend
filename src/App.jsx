import React, { useState } from 'react';

function App() {
  const [formData, setFormData] = useState({
    Temperature: '', RH: '', Ws: '', Rain: '',
    FFMC: '', DMC: '', ISI: '', Classes: '', Region: ''
  });
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('weather');
  const isDesktopLayout = typeof window !== 'undefined' ? window.innerWidth > 900 : true;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setPrediction(null);

    const payload = {
      Temperature: Number(formData.Temperature),
      RH: Number(formData.RH),
      Ws: Number(formData.Ws),
      Rain: Number(formData.Rain),
      FFMC: Number(formData.FFMC),
      DMC: Number(formData.DMC),
      ISI: Number(formData.ISI),
      Classes: Number(formData.Classes),
      Region: Number(formData.Region)
    };

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000/api/predict';
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      const data = await response.json();
      if (data.success) {
        setPrediction(Number(data.result));
      } else {
        alert('Model Processing Error: ' + (data.error || 'Unknown error'));
      }
    } catch (err) {
      console.error(err);
      alert('Cannot connect to the prediction server. Please confirm the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const getRiskMetrics = (val) => {
    if (val === null) return null;
    if (val < 6) return { 
      text: 'Low Fire Risk', 
      color: '#10b981', 
      bg: 'rgba(16, 185, 129, 0.1)', 
      border: 'rgba(16, 185, 129, 0.3)',
      desc: 'Environmental conditions indicate minimal ignition capability. Normal surveillance.',
      pct: 25
    };
    if (val < 17) return { 
      text: 'Moderate Danger', 
      color: '#f59e0b', 
      bg: 'rgba(245, 158, 11, 0.1)', 
      border: 'rgba(245, 158, 11, 0.3)',
      desc: 'Fires can start easily and spread at a moderate rate. Controlled burns restricted.',
      pct: 60
    };
    return { 
      text: 'Extreme Threat Level', 
      color: '#ef4444', 
      bg: 'rgba(239, 68, 68, 0.1)', 
      border: 'rgba(239, 68, 68, 0.3)',
      desc: 'Explosive behavior potential. Wildfires will spread with extreme speed. Maximum alert.',
      pct: 92
    };
  };

  const risk = getRiskMetrics(prediction);

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0a0f1d',
      color: '#f1f5f9',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: '24px',
      boxSizing: 'border-box',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Cinematic Ambient Background Glow Blobs */}
      <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '50vw', height: '50vw', borderRadius: '50%', background: 'rgba(234, 88, 12, 0.08)', filter: 'blur(120px)', pointerEvents: 'none' }}></div>
      <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '45vw', height: '45vw', borderRadius: '50%', background: 'rgba(239, 68, 68, 0.06)', filter: 'blur(120px)', pointerEvents: 'none' }}></div>

      {/* Main Glassmorphic Panel Layout Container */}
      <div style={{
        width: '100%',
        maxWidth: '1100px',
        backgroundColor: 'rgba(22, 30, 49, 0.6)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '24px',
        padding: '32px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        display: 'grid',
        gridTemplateColumns: isDesktopLayout ? '1fr 1.3fr' : '1fr',
        gap: '32px',
        boxSizing: 'border-box'
      }} className="responsive-grid-layout">
        
        {/* Left Column: Analytical Dashboard View */}
        <div style={{
          backgroundColor: '#050914',
          border: '1px solid rgba(255, 255, 255, 0.04)',
          borderRadius: '20px',
          padding: '28px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'between',
          minHeight: '400px'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#f97316', boxShadow: '0 0 12px #f97316' }}></span>
              <span style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '2px', uppercase: 'true', color: '#94a3b8' }}>PREDICTIVE SYSTEM</span>
            </div>
            <h1 style={{ fontSize: '26px', fontWeight: '800', margin: '0 0 8px 0', background: 'linear-gradient(135deg, #fff 0%, #cbd5e1 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Algerian Wildfire Analytics
            </h1>
            <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: '1.6', margin: 0 }}>
              Deep synthesis processing interface tracking the Fire Weather Index (FWI) via specific localized micro-climatic telemetry points.
            </p>
          </div>

          {/* Core Dashboard Visual Display Graphic */}
          <div style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 0' }}>
            {prediction === null ? (
              <div style={{ textAlign: 'center', padding: '24px', border: '1px dashed rgba(255, 255, 255, 0.1)', borderRadius: '16px', maxWidth: '280px' }}>
                <p style={{ fontSize: '13px', fontWeight: '600', color: '#64748b', margin: '0 0 4px 0' }}>Matrix Sync Idle</p>
                <p style={{ fontSize: '11px', color: '#475569', margin: 0 }}>Please fill out meteorological specifications to initialize runtime analysis.</p>
              </div>
            ) : (
              <div style={{ width: '100%', textAlignment: 'center' }}>
                {/* Visual Circle Gauge System Layout */}
                <div style={{ position: 'relative', width: '180px', height: '180px', margin: '0 auto 24px auto', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', transform: 'rotate(-90deg)' }} viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" stroke="rgba(255,255,255,0.03)" strokeWidth="6" fill="transparent" />
                    <circle 
                      cx="50" cy="50" r="42" 
                      stroke={risk.color}
                      strokeWidth="7" 
                      fill="transparent" 
                      strokeDasharray="264" 
                      strokeDashoffset={264 - (264 * risk.pct) / 100}
                      strokeLinecap="round"
                      style={{ transition: 'stroke-dashoffset 1s ease-out' }}
                    />
                  </svg>
                  <span style={{ fontSize: '11px', fontWeight: '700', color: '#64748b', letterSpacing: '1px' }}>INDEX VALUE</span>
                  <span style={{ fontSize: '38px', fontWeight: '900', color: '#fff', tracking: '-1px' }}>{prediction}</span>
                </div>

                {/* Severity Card Wrapper Component */}
                <div style={{ backgroundColor: risk.bg, border: `1px solid ${risk.border}`, borderRadius: '14px', padding: '16px', textAlign: 'left' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <h3 style={{ margin: 0, fontSize: '15px', fontWeight: '700', color: risk.color }}>{risk.text}</h3>
                    <span style={{ fontSize: '10px', backgroundColor: 'rgba(0,0,0,0.4)', padding: '2px 8px', borderRadius: '10px', color: '#cbd5e1' }}>FWI Analysis</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '12px', color: '#cbd5e1', lineHeight: '1.5' }}>{risk.desc}</p>
                </div>
              </div>
            )}
          </div>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#475569' }}>
            <span>Telemetry Baseline Coverage</span>
            <span style={{ fontFamily: 'monospace', color: '#64748b' }}>Bejaia / Sidi Bel-Abbes</span>
          </div>
        </div>

        {/* Right Column: Tabbed Data Entry Control Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          
          {/* Dashboard Tab Selector Header */}
          <div style={{ display: 'flex', backgroundColor: 'rgba(0,0,0,0.3)', padding: '6px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.04)', marginBottom: '24px' }}>
            {[
              { id: 'weather', name: 'Meteorological' },
              { id: 'indices', name: 'FFWI Components' },
              { id: 'context', name: 'Spatial Context' }
            ].map((tab) => (
              <button
                key={tab.id} type="button" onClick={() => setActiveTab(tab.id)}
                style={{
                  flex: 1, padding: '10px 4px', border: 'none', borderRadius: '10px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', transition: '0.2s',
                  backgroundColor: activeTab === tab.id ? '#f97316' : 'transparent',
                  color: activeTab === tab.id ? '#fff' : '#94a3b8'
                }}
              >
                {tab.name}
              </button>
            ))}
          </div>

          {/* Integrated Multi-section Input Layout Framework */}
          <form
            id="fire-weather-form"
            onSubmit={handleSubmit}
            style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
          >
            {/* SUB-SECTION 1: ENVIRONMENTAL SENSORS */}
            {activeTab === 'weather' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                {[
                  { name: 'Temperature', label: 'Air Temperature', unit: '°C', hint: 'Noon max temperature' },
                  { name: 'RH', label: 'Relative Humidity', unit: '%', hint: 'Air humidity coverage percentage' },
                  { name: 'Ws', label: 'Wind Velocity', unit: 'km/h', hint: 'Constant surface wind velocity' },
                  { name: 'Rain', label: 'Precipitation', unit: 'mm', hint: 'Total rainfall depth logs' }
                ].map((input) => (
                  <div key={input.name} style={{ backgroundColor: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase' }}>
                      {input.label}
                      <span style={{ fontFamily: 'monospace' }}>{input.unit}</span>
                    </div>
                    <input
                      type="number"
                      step="any"
                      name={input.name}
                      value={formData[input.name]}
                      onChange={handleChange}
                      required
                      placeholder="0.0"
                      style={{
                        width: '100%',
                        backgroundColor: 'transparent',
                        border: 'none',
                        padding: '8px 0 0 0',
                        color: '#fff',
                        fontSize: '18px',
                        fontWeight: '600',
                        outline: 'none'
                      }}
                    />
                    <p style={{ margin: '4px 0 0 0', fontSize: '10px', color: '#475569' }}>
                      {input.hint}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* SUB-SECTION 2: DENSE MATHEMATICAL SYSTEM CODES */}
            {activeTab === 'indices' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                {[
                  { name: 'FFMC', label: 'Fine Fuel Moisture', desc: 'Moisture rating of surface litter.' },
                  { name: 'DMC', label: 'Duff Moisture Code', desc: 'Moisture index of organic deep soil layer.' },
                  { name: 'ISI', label: 'Initial Spread Index', desc: 'Expected rate of fire spread velocity.' }
                ].map((input) => (
                  <div key={input.name} style={{ backgroundColor: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '14px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div style={{ fontSize: '12px', fontWeight: '600', color: '#cbd5e1' }}>{input.label}</div>
                    <input
                      type="number"
                      step="any"
                      name={input.name}
                      value={formData[input.name]}
                      onChange={handleChange}
                      required
                      placeholder="0.0"
                      style={{
                        width: '100%',
                        backgroundColor: 'transparent',
                        border: 'none',
                        padding: '8px 0 0 0',
                        color: '#fff',
                        fontSize: '18px',
                        fontWeight: '700',
                        outline: 'none'
                      }}
                    />
                    <p style={{ margin: '12px 0 0 0', fontSize: '10px', color: '#475569', borderTop: '1px solid rgba(255,255,255,0.03)', paddingTop: '8px', lineHeight: '1.4' }}>
                      {input.desc}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* SUB-SECTION 3: CLASSIFICATION STRUCTURING METRICS */}
            {activeTab === 'context' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ backgroundColor: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '14px' }}>
                  <div style={{ marginBottom: '8px', fontSize: '12px', fontWeight: '600', color: '#cbd5e1' }}>Target Vegetation Attribute Class</div>
                  <select
                    name="Classes"
                    value={formData.Classes}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      backgroundColor: '#050914',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      padding: '10px',
                      color: '#e2e8f0',
                      fontSize: '13px',
                      outline: 'none'
                    }}
                  >
                    <option value="">-- Choose Condition State --</option>
                    <option value="0">— Controlled / No Initial Fire Record</option>
                  </select>
                </div>

                <div style={{ backgroundColor: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '16px' }}>
                  <div style={{ marginBottom: '8px', fontSize: '12px', fontWeight: '600', color: '#cbd5e1' }}>Geographic Coordinate Sector Zone</div>
                  <select
                    name="Region"
                    value={formData.Region}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      backgroundColor: '#050914',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      padding: '10px',
                      color: '#e2e8f0',
                      fontSize: '13px',
                      outline: 'none'
                    }}
                  >
                    <option value="">-- Choose Data Sector Location --</option>
                    <option value="0">— Northern Coordinates Zone (Bejaia Province)</option>
                    <option value="1">— Northwestern Coordinates Zone (Sidi Bel-Abbes Province)</option>
                  </select>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '16px', marginTop: '20px' }}>
              <span style={{ fontSize: '12px', color: '#64748b' }}>
                {loading ? 'Processing request…' : 'Ready for new prediction'}
              </span>
              <button
                type="submit"
                style={{
                  background: 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)',
                  border: 'none',
                  borderRadius: '999px',
                  padding: '10px 20px',
                  color: '#fff',
                  fontSize: '13px',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                {loading ? 'Computing…' : 'Predict FWI'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
