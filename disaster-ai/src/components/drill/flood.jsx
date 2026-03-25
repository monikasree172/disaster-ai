import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useNavigate } from "react-router-dom";
import floodSoundFile from "../assets/flood.mp3"; 

const FloodDrill = () => {
  const mountRef = useRef(null);
  const navigate = useNavigate();

  // Audio Refs
  const floodAudio = useRef(new Audio(floodSoundFile));
  const alertAudio = useRef(new Audio("https://actions.google.com/sounds/v1/alarms/beep_short.ogg"));

  const [gameStarted, setGameStarted] = useState(false);
  const [score, setScore] = useState(0);
  const [instruction, setInstruction] = useState("1. QUICK! SHUT OFF MAIN POWER (Gray Box)");
  const [timerDisplay, setTimerDisplay] = useState(100);
  const [showOverlay, setShowOverlay] = useState(false);
  const [centerWarning, setCenterWarning] = useState("");

  const game = useRef({
    isActive: false,
    powerOff: false,
    unplugged: false,
    savedDocs: false,
    onHighGround: false,
    waterLevel: 0.1, 
    timeRemaining: 100,
  });

  const startDrill = () => {
    // Reset internal state
    game.current.isActive = true;
    game.current.waterLevel = 0.1;
    game.current.timeRemaining = 100;
    
    setGameStarted(true);
    
    // Play sound immediately on interaction
    floodAudio.current.loop = true;
    floodAudio.current.play().catch(e => console.error("Audio playback failed:", e));
  };

  useEffect(() => {
    // Local copy of audio for cleanup (Fixes ESLint Warning)
    const currentFloodAudio = floodAudio.current;
    const mount = mountRef.current;
    
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xddeeff); 

    const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 15, 25);
    camera.lookAt(0, 4, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.0));

    // Components
    const createBox = (w, h, d, color, x, y, z, name) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color }));
      mesh.position.set(x, y, z);
      mesh.name = name;
      scene.add(mesh);
      return mesh;
    };

    createBox(32, 0.5, 32, 0x8d6e63, 0, 0, 0, "floor"); 
    createBox(32, 16, 0.5, 0xffffff, 0, 8, -16, "wall"); 
    createBox(0.5, 16, 32, 0xffffff, -15.8, 8, 0, "wall");

    const breaker = createBox(2, 3, 0.5, 0x757575, -15.5, 9, -5, "breaker");
    createBox(1.0, 1.0, 0.2, 0x1a1a1a, -15.8, 5, 5, "socket");

    createBox(8, 4, 5, 0x5d4037, -8, 2, 5, "table");
    createBox(2.5, 0.2, 1.8, 0x1a1a1a, -8, 4.2, 5, "laptop");
    createBox(2.5, 1.8, 0.1, 0x1a1a1a, -8, 5, 4.1, "laptop_screen");
    
    const wirePoints = [new THREE.Vector3(-8, 4.2, 5), new THREE.Vector3(-15.8, 5, 5)];
    const wireLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints(wirePoints), new THREE.LineBasicMaterial({ color: 0x000000 }));
    scene.add(wireLine);

    const docs = createBox(2.5, 0.4, 3, 0xffeb3b, -6, 4.3, 6, "docs");
    createBox(12, 1, 12, 0x4caf50, 10, 12, -10, "attic");
    createBox(1.5, 12, 0.3, 0x9e9e9e, 10, 6, -4, "ladder");

    const water = new THREE.Mesh(
      new THREE.BoxGeometry(32.2, 1, 32.2),
      new THREE.MeshStandardMaterial({ color: 0x2196f3, transparent: true, opacity: 0.6 })
    );
    water.position.y = 0.1; 
    scene.add(water);

    const handleClick = (e) => {
      if (!game.current.isActive) return;

      const mouse = new THREE.Vector2((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(scene.children);
      
      if (!hits.length) return;
      const obj = hits[0].object;

      if (obj.name === "breaker" && !game.current.powerOff) {
        game.current.powerOff = true;
        setScore(s => s + 25);
        breaker.material.color.setHex(0x4caf50);
        setInstruction("2. UNPLUG THE LAPTOP FROM THE BLACK SWITCH");
      } else if (obj.name.includes("laptop") || obj.name === "socket") {
        if (!game.current.powerOff) {
          alertAudio.current.play();
          setCenterWarning("⚡ SHOCK HAZARD! TURN OFF POWER FIRST!");
          setTimeout(() => setCenterWarning(""), 2000);
        } else if (!game.current.unplugged) {
          game.current.unplugged = true;
          setScore(s => s + 25);
          wireLine.visible = false;
          setInstruction("3. SECURE THE YELLOW DOCUMENTS");
        }
      } else if (obj.name === "docs" && !game.current.savedDocs) {
        if (!game.current.unplugged) {
          alertAudio.current.play();
          setCenterWarning("⚠️ UNPLUG ELECTRONICS FIRST!");
          setTimeout(() => setCenterWarning(""), 2000);
        } else {
          game.current.savedDocs = true;
          setScore(s => s + 25);
          docs.visible = false;
          setInstruction("4. ESCAPE TO THE ATTIC IMMEDIATELY!");
        }
      } else if (obj.name === "ladder" || obj.name === "attic") {
        if (game.current.savedDocs) {
          game.current.onHighGround = true;
          setScore(s => s + 25);
          game.current.isActive = false;
          currentFloodAudio.pause();
          setShowOverlay(true);
        }
      }
    };

    window.addEventListener("mousedown", handleClick);

    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      if (game.current.isActive) {
        // Water Rises slowly up to knee level
        if (game.current.waterLevel < 2.5) {
          game.current.waterLevel += 0.003; 
          water.position.y = game.current.waterLevel;
        }

        // Timer bar
        game.current.timeRemaining -= 0.04;
        setTimerDisplay(game.current.timeRemaining);

        if (game.current.timeRemaining <= 0) {
          game.current.isActive = false;
          currentFloodAudio.pause();
          setShowOverlay(true);
        }
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.removeEventListener("mousedown", handleClick);
      cancelAnimationFrame(animationId);
      currentFloodAudio.pause(); // Uses the local variable fix
      renderer.dispose();
      if (mount && mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []); // Empty dependency array means this runs once

  return (
    <div style={styles.container}>
      <button onClick={() => navigate("/student")} style={styles.backBtn}>←</button>
      
      {!gameStarted && (
        <div style={styles.overlayStart}>
          <div style={styles.card}>
            <h2 style={{color: '#d32f2f'}}>⚠️ FLOOD ALERT</h2>
            <p>A flood is starting! You must protect your home and get to high ground.</p>
            <button style={styles.btn} onClick={startDrill}>START DRILL</button>
          </div>
        </div>
      )}

      <div style={styles.hud}>
        <div style={{ fontSize: 20, fontWeight: "bold", color: "#d32f2f" }}>FLOOD EMERGENCY</div>
        <div style={{ color: "#2c3e50", marginTop: 5, fontWeight: "bold" }}>{instruction}</div>
      </div>

      {centerWarning && <div style={styles.warningBox}>{centerWarning}</div>}

      <div style={styles.timerTrack}>
        <div style={{ ...styles.timerFill, width: `${timerDisplay}%` }} />
      </div>

      {showOverlay && (
        <div style={styles.overlay}>
          <div style={styles.card}>
            <h1>{score === 100 ? "WELL DONE!" : "TRY AGAIN"}</h1>
            <h2 style={{ fontSize: 60, margin: "10px 0", color: score === 100 ? '#2e7d32' : '#d32f2f' }}>{score} XP</h2>
            <button style={styles.btn} onClick={() => window.location.reload()}>RETRY</button>
            <button style={{ ...styles.btn, background: "#444" }} onClick={() => navigate("/student")}>HUB</button>
          </div>
        </div>
      )}
      <div ref={mountRef} style={{ width: "100%", height: "100%" }} />
    </div>
  );
};

const styles = {
  container: { width: "100vw", height: "100vh", position: "relative", overflow: "hidden", background: "#000" },
  overlayStart: { position: "absolute", inset: 0, background: "rgba(0,0,0,0.85)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 2000 },
  backBtn: { position: "absolute", top: 20, left: 20, zIndex: 3000, background: "#000", color: "#fff", border: "none", borderRadius: "50%", width: 45, height: 45, cursor: "pointer" },
  hud: { position: "absolute", top: 25, left: "50%", transform: "translateX(-50%)", background: "white", padding: "15px 40px", borderRadius: 15, textAlign: "center", zIndex: 150, border: "2px solid #d32f2f", minWidth: '400px' },
  warningBox: { position: "absolute", top: "45%", left: "50%", transform: "translate(-50%, -50%)", background: "#d32f2f", color: "white", padding: "25px 50px", borderRadius: 10, zIndex: 500, fontWeight: "bold", textAlign: "center" },
  timerTrack: { position: "absolute", bottom: 0, width: "100%", height: 18, background: "#eee", zIndex: 100 },
  timerFill: { height: "100%", background: "#d32f2f", transition: "width 0.1s linear" },
  overlay: { position: "absolute", inset: 0, background: "rgba(0,0,0,0.85)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 },
  card: { background: "white", padding: 60, borderRadius: 25, textAlign: "center" },
  btn: { margin: 10, padding: "15px 35px", background: "#2e7d32", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontWeight: "bold", fontSize: 18 }
};

export default FloodDrill;