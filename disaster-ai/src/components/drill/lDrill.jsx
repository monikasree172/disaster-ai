import React, { useState, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, MeshReflectorMaterial } from "@react-three/drei";
import { useNavigate } from "react-router-dom";
import * as THREE from "three";
import thunderAudio from "../assets/thunder-sound.mp3";

/* --- 1. RAIN COMPONENT (YOUR ORIGINAL) --- */
const Rain = () => {
  const count = 5000;
  const rainRef = useRef();
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 120;
      p[i * 3 + 1] = Math.random() * 60;
      p[i * 3 + 2] = (Math.random() - 0.5) * 250;
    }
    return p;
  }, []);

  useFrame(() => {
    if (!rainRef.current) return;
    for (let i = 0; i < count; i++) {
      rainRef.current.geometry.attributes.position.array[i * 3 + 1] -= 1.2;
      if (rainRef.current.geometry.attributes.position.array[i * 3 + 1] < 0) {
        rainRef.current.geometry.attributes.position.array[i * 3 + 1] = 60;
      }
    }
    rainRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={rainRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={points} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.12} color="#ffffff" transparent opacity={0.4} />
    </points>
  );
};

/* --- 2. LIGHTNING COMPONENT (YOUR ORIGINAL) --- */
const LightningBolt = ({ active }) => {
  const points = useMemo(() => {
    const pts = [];
    let startX = (Math.random() - 0.5) * 60;
    for (let i = 0; i < 8; i++) {
      pts.push(new THREE.Vector3(startX + (Math.random() - 2), 50 - i * 7, -35 + Math.random() * 4));
    }
    return pts;
  }, [active]);

  if (!active) return null;
  const curve = new THREE.CatmullRomCurve3(points);

  return (
    <mesh>
      <tubeGeometry args={[curve, 16, 0.4, 8, false]} />
      <meshBasicMaterial color="#ffffff" />
    </mesh>
  );
};

/* --- 3. STYLES (MATCHING EARTHQUAKE UI) --- */
const styles = {
  overlayStart: { position: "absolute", inset: 0, background: "rgba(0,0,0,0.85)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 4000 },
  card: { background: "white", padding: 60, borderRadius: 25, textAlign: "center" },
  resultsCard: { background: "white", padding: "40px 60px", borderRadius: 25, textAlign: "center", minWidth: "350px" },
  statsRow: { display: "flex", justifyContent: "space-between", margin: "10px 0", fontSize: "1.1rem", borderBottom: "1px solid #eee", paddingBottom: "5px" },
  btn: { padding: "15px 35px", background: "#2e7d32", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontWeight: "bold", fontSize: 18 },
  backBtn: { position: "absolute", top: "20px", left: "20px", zIndex: 3000, background: "none", border: "none", color: "white", fontSize: "30px", cursor: "pointer" },
  marksBadge: { position: "absolute", top: "20px", left: "50%", transform: "translateX(-50%)", zIndex: 3000, background: "#2ecc71", color: "white", padding: "8px 20px", borderRadius: "20px", fontWeight: "bold", border: "2px solid white" },
};

const ui = {
  overlay: { position: "absolute", bottom: "40px", width: "100%", padding: "15px", display: "flex", justifyContent: "center", pointerEvents: "none", zIndex: 100 },
  box: { background: "rgba(0,0,0,0.9)", color: "white", padding: "10px 20px", borderRadius: "10px", border: "1px solid #444", minWidth: "250px", textAlign: "center", pointerEvents: "auto" },
};

/* --- 4. MAIN DRILL COMPONENT --- */
const LDrill = () => {
  const navigate = useNavigate();
  const [drillStarted, setDrillStarted] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [isFlashing, setIsFlashing] = useState(false);
  const [score, setScore] = useState(100);
  const [msg, setMsg] = useState("🌩️ STORM ALERT: Find safety!");
  const [accuracyPEN, setAccuracyPEN] = useState(0);
  
  const audio = useMemo(() => new Audio(thunderAudio), []);

  const startDrill = () => {
    setDrillStarted(true);
    audio.loop = true;
    audio.play().catch(() => {});
  };

  useEffect(() => {
    if (!drillStarted || showResults) return;
    const flash = () => {
      setIsFlashing(true);
      setTimeout(() => setIsFlashing(false), 120);
      setTimeout(flash, Math.random() * 4000 + 2000);
    };
    flash();

    const timer = setInterval(() => {
      setScore(s => Math.max(0, s - 0.5));
    }, 1000);

    return () => {
      audio.pause();
      clearInterval(timer);
    };
  }, [drillStarted, showResults, audio]);

  const handleAction = (type) => {
    if (!drillStarted || showResults) return;
    if (type === "road") {
      setMsg("❌ Avoid open roads!");
      setScore((s) => Math.max(0, s - 10));
      setAccuracyPEN(p => p + 1);
    } else if (type === "lake") {
      setMsg("🌊 Water conducts electricity!");
      setScore((s) => Math.max(0, s - 10));
      setAccuracyPEN(p => p + 1);
    } else if (type === "tree") {
      setMsg("🌳 Trees attract lightning!");
      setScore((s) => Math.max(0, s - 15));
      setAccuracyPEN(p => p + 1);
    } else if (type === "shelter") {
      audio.pause();
      setShowResults(true);
    }
  };

  return (
    <div style={{ width: "100vw", height: "100vh", background: "#0f172a", position: "relative" }}>
      
      {/* BACK BUTTON */}
      <button onClick={() => navigate("/student")} style={styles.backBtn}>⬅</button>

      {/* SAFETY MARKS HUD */}
      {drillStarted && !showResults && (
        <div style={styles.marksBadge}>SAFETY MARKS: {Math.floor(score)}%</div>
      )}

      {/* START OVERLAY */}
      {!drillStarted && (
        <div style={styles.overlayStart}>
          <div style={styles.card}>
            <h2 style={{ color: "#d32f2f" }}>⚠️ LIGHTNING ALERT</h2>
            <p>A storm is starting. Reach the shelter as fast as possible.</p>
            <button style={styles.btn} onClick={startDrill}>START DRILL</button>
          </div>
        </div>
      )}

      {/* EARTHQUAKE-STYLE RESULTS OVERLAY */}
      {showResults && (
        <div style={styles.overlayStart}>
          <div style={styles.resultsCard}>
            <h1 style={{ color: "#2ecc71", margin: "0 0 10px 0" }}>DRILL COMPLETE</h1>
            <div style={styles.statsRow}>
              <span>XP Earned:</span>
              <span style={{ fontWeight: "bold", color: "#f1c40f" }}>+{Math.floor(score * 2)}</span>
            </div>
            <div style={styles.statsRow}>
              <span>Accuracy:</span>
              <span>{Math.max(0, 100 - (accuracyPEN * 20))}%</span>
            </div>
            <div style={styles.statsRow}>
              <span>Safety Marks:</span>
              <span style={{ fontWeight: "bold" }}>{Math.floor(score)}%</span>
            </div>
            <button style={{...styles.btn, marginTop: "20px"}} onClick={() => navigate("/student")}>CONTINUE</button>
          </div>
        </div>
      )}

      {/* YOUR ORIGINAL 3D SCENE */}
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 18, 65]} fov={60} />
        <ambientLight intensity={0.8} />
        <pointLight position={[0, 45, 0]} intensity={isFlashing ? 2000 : 0} />

        <Rain />
        <LightningBolt active={isFlashing} />

        {/* ROAD */}
        <group onClick={() => handleAction("road")}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[30, 1000]} />
            <MeshReflectorMaterial roughness={1} color="#111" metalness={0.5} />
          </mesh>
          {[...Array(40)].map((_, i) => (
            <mesh key={i} position={[0, 0.12, 400 - i * 30]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.8, 12]} />
              <meshBasicMaterial color="white" transparent opacity={0.8} />
            </mesh>
          ))}
        </group>

        {/* LAKE */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-45, 0.06, 15]} onClick={() => handleAction("lake")}>
          <circleGeometry args={[25, 64]} />
          <meshStandardMaterial color="#0ea5e9" roughness={0.1} metalness={0.8} />
        </mesh>

        {/* TRANSFORMER */}
        <group position={[-28, 0, 25]} rotation={[0, 0, 0.15]} onClick={() => handleAction("transformer")}>
          <mesh position={[0, 10, 0]}><cylinderGeometry args={[0.7, 0.7, 20]} /><meshStandardMaterial color="#1e293b" /></mesh>
          <mesh position={[0, 18, 0]}><boxGeometry args={[5, 6, 5]} /><meshStandardMaterial color="#334155" /></mesh>
          <mesh position={[0, 21.5, 0]}><sphereGeometry args={[0.8]} /><meshBasicMaterial color="#ff0000" /></mesh>
          <pointLight position={[0, 21.5, 0]} intensity={20} color="red" distance={25} />
        </group>

        {/* SHELTER */}
        <group position={[35, 0, 10]} onClick={() => handleAction("shelter")}>
          <mesh position={[0, 6, 0]}><boxGeometry args={[14, 12, 1.2]} /><meshStandardMaterial color="#6d4c41" /></mesh>
          <mesh position={[-7, 6, 4]}><boxGeometry args={[1.2, 12, 8]} /><meshStandardMaterial color="#6d4c41" /></mesh>
          <mesh position={[7, 6, 4]}><boxGeometry args={[1.2, 12, 8]} /><meshStandardMaterial color="#6d4c41" /></mesh>
          <mesh position={[0, 12, 4]} rotation={[0.45, 0, 0]}><boxGeometry args={[16, 1, 12]} /><meshStandardMaterial color="#4e342e" /></mesh>
        </group>

        {/* TREES */}
        {[...Array(20)].map((_, i) => (
          <group key={i} position={[i % 2 === 0 ? -65 : 65, 0, 200 - i * 40]} onClick={(e) => { e.stopPropagation(); handleAction("tree") }}>
            <mesh position={[0, 5, 0]}><cylinderGeometry args={[1, 1.4, 10]} /><meshStandardMaterial color="#3e2723" /></mesh>
            <mesh position={[0, 24, 0]}><coneGeometry args={[11, 28, 8]} /><meshStandardMaterial color="#064e3b" /></mesh>
          </group>
        ))}

        <OrbitControls enableZoom />
      </Canvas>

      {/* BOTTOM HUD BOX */}
      {!showResults && (
        <div style={ui.overlay}>
          <div style={ui.box}>
            <h5 style={{ margin: "0", fontSize: "1rem" }}>⚡ STORM PROTOCOL</h5>
            <p style={{ margin: "5px 0", fontSize: "0.85rem" }}>{msg}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default LDrill;