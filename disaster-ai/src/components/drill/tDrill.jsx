import React, { useState, useMemo, useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PerspectiveCamera, Sky, Cloud, Html } from "@react-three/drei";
import { useNavigate } from "react-router-dom";
import * as THREE from "three";
import tornadoSound from "../assets/tornado-sound.mp3";

/* ---------------- SAND + DUST PARTICLES (ORIGINAL) ---------------- */
const SandStorm = ({ intensity }) => {
  const count = 2000;
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = Math.random() * 600 - 300;
      arr[i * 3 + 1] = Math.random() * 40;
      arr[i * 3 + 2] = Math.random() * 600 - 300;
    }
    return arr;
  }, []);

  useFrame(() => {
    const p = ref.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      p[i * 3] += 0.8 + intensity * 6;
      if (p[i * 3] > 300) p[i * 3] = -300;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={count} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#d6c7a1" size={0.5} transparent opacity={0.5} />
    </points>
  );
};

/* ---------------- WINDOWS (ORIGINAL) ---------------- */
const HouseWindows = ({ speed }) => {
  if (speed >= 180) return null;
  const windows = [[-15, 12, 25.1], [15, 12, 25.1], [-10, 38, 20.1], [10, 38, 20.1]];
  return (
    <group>
      {windows.map((p, i) => (
        <mesh key={i} position={p}>
          <planeGeometry args={[10, 12]} />
          <meshStandardMaterial color="#0ea5e9" emissive="#bae6fd" emissiveIntensity={2} transparent opacity={0.9} />
        </mesh>
      ))}
    </group>
  );
};

/* ---------------- TORNADO (ORIGINAL) ---------------- */
const FinalTornado = ({ intensity }) => {
  const ref = useRef();
  const shape = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 25; i++) {
      const r = (Math.pow(i * 0.4, 1.5) + 2) * (0.6 + intensity * 4);
      pts.push(new THREE.Vector2(r, i * 9));
    }
    return pts;
  }, [intensity]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y += 0.1 + intensity * 0.4;
    ref.current.position.x = 40 + Math.sin(t * (0.4 + intensity)) * intensity * 130;
  });

  return (
    <group ref={ref} position={[40, -1, -220]}>
      <mesh>
        <latheGeometry args={[shape, 32]} />
        <meshStandardMaterial color="#777777" />
      </mesh>
      <Cloud scale={15 + intensity * 12} opacity={0.9} color="#000000" position={[0, 5, 0]} />
    </group>
  );
};

/* ---------------- WINDMILL (ORIGINAL) ---------------- */
const Windmill = ({ position, intensity, breakCompletely }) => {
  const blades = useRef();
  const speed = intensity * 310;
  const broken = breakCompletely && speed >= 180;

  useFrame(() => {
    if (blades.current && !broken) {
      blades.current.rotation.z += 0.15 + intensity * 2;
    }
  });

  return (
    <group position={position} rotation={[0, 0, broken ? 1.6 : 0]}>
      <mesh position={[0, 40, 0]}>
        <cylinderGeometry args={[1.2, 2.2, 80]} />
        <meshStandardMaterial color="#ccc" />
      </mesh>
      {!broken && (
        <group ref={blades} position={[0, 80, 2]}>
          {[0, 120, 240].map((a) => (
            <mesh key={a} rotation={[0, 0, THREE.MathUtils.degToRad(a)]} position={[0, 18, 0]}>
              <boxGeometry args={[3, 40, 0.5]} />
              <meshStandardMaterial color="white" />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};

/* ---------------- CAMERA SHAKE (ORIGINAL) ---------------- */
const CameraRig = ({ intensity }) => {
  useFrame((state) => {
    if (intensity > 0.4) {
      const shake = (intensity - 0.4) * 2.5;
      state.camera.position.x = Math.sin(state.clock.elapsedTime * 20) * shake;
      state.camera.position.y = 90 + Math.cos(state.clock.elapsedTime * 25) * shake;
    }
  });
  return <PerspectiveCamera makeDefault position={[0, 90, 320]} />;
};

/* ---------------- MAIN DRILL ---------------- */
const TDrill = () => {
  const navigate = useNavigate();
  const [intensity, setIntensity] = useState(0);
  const [location, setLocation] = useState("outside");
  const [msg, setMsg] = useState("Step 1: Monitor the environment.");
  const [score, setScore] = useState(100);
  const [showResults, setShowResults] = useState(false); // Added for Earthquake-style finish

  const audioRef = useRef(null);
  useEffect(() => {
    audioRef.current = new Audio(tornadoSound);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.7;
    const startAudio = () => {
      audioRef.current.play().catch(() => {});
      window.removeEventListener("click", startAudio);
    };
    window.addEventListener("click", startAudio);
    return () => {
      if (audioRef.current) audioRef.current.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (showResults) return;
    const t = setInterval(() => setIntensity(v => Math.min(v + 0.003, 1)), 200);
    return () => clearInterval(t);
  }, [showResults]);

  const speed = Math.round(intensity * 310);

  useEffect(() => {
    if (speed >= 50 && speed < 150) setMsg("👀 Watch the windmills. Wind is increasing.");
    if (speed >= 150 && speed < 180 && location === "outside") {
      setMsg("🚨 DANGER! Get into the Red House NOW!");
      setScore(s => Math.max(s - 0.2, 0));
    }
    if (speed >= 180 && location === "house") setMsg("💥 WINDOWS SHATTERED! Run to the STORM CELLAR!");
    if (speed >= 190 && location === "house") setScore(s => Math.max(s - 0.5, 0));
  }, [speed, location]);

  const handleFinish = () => {
    if (audioRef.current) audioRef.current.pause();
    setShowResults(true); // Switch to Results UI
  };

  return (
    <div style={{ width: "100vw", height: "100vh", background: "#1a1a1a", position: "relative" }}>
      
      {/* 1. BACK BUTTON */}
      <button onClick={() => navigate("/student")} style={styles.backBtn}>⬅</button>

      {/* 2. SAFETY MARKS BADGE */}
      {!showResults && (
        <div style={styles.marksBadge}>SAFETY MARKS: {Math.floor(score)}%</div>
      )}

      {/* 3. EARTHQUAKE-STYLE RESULTS OVERLAY */}
      {showResults && (
        <div style={styles.overlayResults}>
          <div style={styles.resultsCard}>
            <h1 style={{ color: "#2ecc71", margin: "0 0 10px 0" }}>DRILL COMPLETE</h1>
            <div style={styles.statsRow}>
              <span>XP Earned:</span>
              <span style={{ fontWeight: "bold", color: "#f1c40f" }}>+{Math.floor(score * 2.5)}</span>
            </div>
            <div style={styles.statsRow}>
              <span>Final Safety Marks:</span>
              <span style={{ fontWeight: "bold" }}>{Math.floor(score)}%</span>
            </div>
            <button style={styles.continueBtn} onClick={() => navigate("/student")}>CONTINUE</button>
          </div>
        </div>
      )}

      <Canvas>
        <CameraRig intensity={intensity} />
        <Sky turbidity={60} rayleigh={2} sunPosition={[1, -0.1, 1]} />
        <ambientLight intensity={0.5} />
        <SandStorm intensity={intensity} />
        <FinalTornado intensity={intensity} />
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2000, 2000]} />
          <meshStandardMaterial color="#5c4d3c" />
        </mesh>

        <group position={[-240, 0, -140]} onClick={() => location === "outside" && setLocation("house")}>
          <mesh position={[0, 15, 0]}>
            <boxGeometry args={[70, 30, 50]} />
            <meshStandardMaterial color="#7f1d1d" />
          </mesh>
          <mesh position={[0, 45, 0]}>
            <boxGeometry args={[50, 30, 40]} />
            <meshStandardMaterial color="#991b1b" />
          </mesh>
          <HouseWindows speed={speed} />
          <mesh position={[0, 65, 0]} rotation={[0, Math.PI / 4, 0]}>
            <cylinderGeometry args={[0, 60, 10, 4]} />
            <meshStandardMaterial color="#451a03" />
          </mesh>
          {location === "outside" && (
            <Html position={[0, 95, 0]} center>
              <div style={ui.houseBtn}>GO TO HOUSE</div>
            </Html>
          )}
        </group>

        <group position={[-160, 4, 100]} onClick={() => location === "house" && speed >= 180 && handleFinish()}>
          <mesh position={[0, 2, 0]}>
            <boxGeometry args={[50, 12, 40]} />
            <meshStandardMaterial color="#111" />
          </mesh>
          <Html position={[0, 18, 0]} center>
            <div style={ui.cellarBtn}>STORM CELLAR</div>
          </Html>
        </group>

        <Windmill position={[120, 0, 40]} intensity={intensity} breakCompletely />
        <Windmill position={[260, 0, -80]} intensity={intensity} breakCompletely={false} />
      </Canvas>

      {!showResults && (
        <div style={ui.box}>
          <h2 style={{ margin: 0, fontSize: "1.4rem", color: speed >= 180 ? "#ef4444" : "white" }}>
            WIND: {speed} MPH
          </h2>
          <div style={{ fontWeight: "bold", margin: "8px 0", minHeight: "2.5em" }}>{msg}</div>
          <div style={{ fontSize: "0.75rem", opacity: 0.6 }}>
            LOCATION: {location.toUpperCase()}
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  backBtn: { position: "absolute", top: "20px", left: "20px", zIndex: 3000, background: "none", border: "none", color: "white", fontSize: "30px", cursor: "pointer" },
  marksBadge: { position: "absolute", top: "20px", left: "50%", transform: "translateX(-50%)", zIndex: 3000, background: "#2ecc71", color: "white", padding: "8px 20px", borderRadius: "20px", fontWeight: "bold", border: "2px solid white" },
  overlayResults: { position: "absolute", inset: 0, background: "rgba(0,0,0,0.85)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 4000 },
  resultsCard: { background: "white", padding: "40px 60px", borderRadius: 25, textAlign: "center", minWidth: "350px" },
  statsRow: { display: "flex", justifyContent: "space-between", margin: "15px 0", fontSize: "1.2rem", borderBottom: "1px solid #eee", paddingBottom: "8px" },
  continueBtn: { marginTop: "20px", padding: "12px 40px", background: "#2ecc71", color: "white", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer", fontSize: "1.1rem" }
};

const ui = {
  box: { position: "absolute", bottom: "25px", left: "50%", transform: "translateX(-50%)", background: "rgba(0,0,0,0.95)", color: "white", padding: "15px 25px", borderRadius: "12px", border: "1px solid #444", width: "min(90vw, 360px)", textAlign: "center", zIndex: 10 },
  houseBtn: { background: "#dc2626", color: "white", padding: "8px 16px", borderRadius: "6px", fontWeight: "bold", border: "2px solid white", cursor: "pointer" },
  cellarBtn: { background: "#15803d", color: "white", padding: "6px 12px", borderRadius: "4px", fontSize: "0.75rem", fontWeight: "bold", border: "1px solid white", cursor: "pointer" }
};

export default TDrill;