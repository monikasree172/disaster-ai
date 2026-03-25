import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Student() {
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "student") navigate("/");
  }, [navigate]);

  const disasterTypes = [
    { id: 'earthquake', name: 'Earthquake', icon: '🌋', desc: 'Protocol: Drop, Cover, and Hold On.' },
    { id: 'fire', name: 'Fire Outbreak', icon: '🔥', desc: 'Protocol: Stay low and find the exit.' },
    { id: 'flood', name: 'Flood Safety', icon: '🌊', desc: 'Protocol: Seek higher ground immediately.' },
    { id: 'lightning', name: 'Lightning', icon: '⚡', desc: 'Protocol: Avoid tall objects and open fields.' },
    { id: 'tornado', name: 'Tornado', icon: '🌪️', desc: 'Protocol: Go to the lowest interior room.' }
  ];

  const handleNavigation = (type, mode) => {
    navigate(`/${mode}/${type}`);
  };

  return (
    <div className="portal-container">
      <header className="portal-header">
        <div className="brand">
          <span className="logo-small">⚠️</span>
          <div>
            <h1>ResilienceDRIVE</h1>
            <p>Institutional Safety Portal</p>
          </div>
        </div>
        <button onClick={() => { localStorage.clear(); navigate("/"); }} className="logout-btn">
          Sign Out
        </button>
      </header>

      <main className="portal-content">
        {/* --- DRILL SECTION --- */}
        <section className="portal-section">
          <div className="section-title-wrapper">
            <h2>3D Interactive Drills</h2>
            <span className="badge">Active Simulation</span>
          </div>
          <div className="portal-grid">
            {disasterTypes.map((d) => (
              <div key={d.id} className="module-card">
                <div className="module-icon">{d.icon}</div>
                <h3>{d.name}</h3>
                <p>{d.desc}</p>
                <button 
                  className="action-btn primary-btn"
                  onClick={() => handleNavigation(d.id, 'drill')}
                >
                  Start Drill
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* --- QUIZ SECTION --- */}
        <section className="portal-section">
          <div className="section-title-wrapper">
            <h2>Theory Assessment</h2>
            <span className="badge-dark">Certification</span>
          </div>
          <div className="portal-grid">
            {disasterTypes.map((d) => (
              <div key={d.id} className="module-card">
                <div className="module-icon-small">📝</div>
                <h3>{d.name} Quiz</h3>
                <p>Validate theoretical preparedness for {d.name} events.</p>
                <button 
                  className="action-btn secondary-btn"
                  onClick={() => handleNavigation(d.id, 'quiz')}
                >
                  Take Quiz
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      <style>{`
        .portal-container {
          min-height: 100vh;
          background: #121212;
          color: white;
          font-family: 'Inter', sans-serif;
          padding: 40px 20px;
        }
        .portal-header {
          max-width: 1200px;
          margin: 0 auto 60px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #2a2a2a;
          padding-bottom: 20px;
        }
        .brand { display: flex; align-items: center; gap: 15px; }
        .logo-small { font-size: 32px; }
        .brand h1 { margin: 0; font-size: 22px; letter-spacing: -0.5px; font-weight: 700; }
        .brand p { margin: 0; color: #666; font-size: 13px; text-transform: uppercase; letter-spacing: 1px; }
        
        .logout-btn {
          padding: 8px 16px;
          border-radius: 4px;
          border: 1px solid #333;
          background: transparent;
          color: #888;
          cursor: pointer;
          font-size: 13px;
          transition: all 0.2s;
        }
        .logout-btn:hover { color: #e74c3c; border-color: #e74c3c; }

        .portal-content { max-width: 1200px; margin: 0 auto; }
        .portal-section { margin-bottom: 60px; }
        
        .section-title-wrapper {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 25px;
        }
        .section-title-wrapper h2 { font-size: 20px; font-weight: 600; margin: 0; color: #eee; }
        
        .badge { background: #e74c3c; font-size: 10px; padding: 3px 8px; border-radius: 3px; font-weight: 800; color: white; }
        .badge-dark { background: #2a2a2a; font-size: 10px; padding: 3px 8px; border-radius: 3px; font-weight: 800; color: #666; }

        .portal-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 20px;
        }

        .module-card {
          background: #1a1a1a;
          padding: 25px;
          border-radius: 8px;
          text-align: center;
          border: 1px solid #2a2a2a;
          transition: border-color 0.3s ease;
        }
        .module-card:hover {
          border-color: #444;
        }

        .module-icon { font-size: 36px; margin-bottom: 15px; }
        .module-icon-small { font-size: 28px; margin-bottom: 15px; opacity: 0.5; }
        
        .module-card h3 { font-size: 17px; margin: 0 0 8px; color: #fff; font-weight: 600; }
        .module-card p { font-size: 13px; color: #666; line-height: 1.4; margin-bottom: 20px; min-height: 36px; }

        .action-btn {
          width: 100%;
          padding: 12px;
          border: none;
          border-radius: 4px;
          font-weight: 700;
          cursor: pointer;
          font-size: 13px;
          transition: background 0.2s;
          text-transform: uppercase;
        }
        .primary-btn { background: #e74c3c; color: white; }
        .primary-btn:hover { background: #c0392b; }
        
        .secondary-btn { background: #2a2a2a; color: #888; }
        .secondary-btn:hover { background: #333; color: white; }
      `}</style>
    </div>
  );
}

export default Student;