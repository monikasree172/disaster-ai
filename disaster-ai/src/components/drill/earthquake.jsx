import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useNavigate } from "react-router-dom";
import earthquakeSound from "../assets/earthquake.mp3";

const EarthquakeDrill = () => {
  const mountRef = useRef(null);
  const navigate = useNavigate();
  const audioRef = useRef(null);

  const [drillStarted, setDrillStarted] = useState(false);
  const [score, setScore] = useState(0);
  const [instruction, setInstruction] = useState(
    "SECURE UTILITIES (Yellow Switch)"
  );
  const [timerDisplay, setTimerDisplay] = useState(100);
  const [showOverlay, setShowOverlay] = useState(false);
  const [centerWarning, setCenterWarning] = useState("");

  const drill = useRef({
    isActive: false,
    switchOff: false,
    covered: false,
    timeRemaining: 100,
    score: 0,
  });

  const startDrill = () => {
    drill.current.isActive = true;
    drill.current.timeRemaining = 100;
    setDrillStarted(true);

    audioRef.current.loop = true;
    audioRef.current.volume = 0.7;
    audioRef.current.play().catch(() => {});
  };

  const stopSound = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  useEffect(() => {
    audioRef.current = new Audio(earthquakeSound);

    const mount = mountRef.current;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf0f0f0);

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );

    const anchor = { x: 0, y: 8, z: 14 };
    camera.position.set(anchor.x, anchor.y, anchor.z);
    camera.lookAt(0, 2, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.3));

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(60, 60),
      new THREE.MeshStandardMaterial({ color: 0xe0e0e0 })
    );
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(50, 25, 1),
      new THREE.MeshStandardMaterial({ color: 0xffffff })
    );
    wall.position.set(0, 12.5, -12);
    scene.add(wall);

    const createBox = (w, h, d, color, x, y, z, name) => {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshStandardMaterial({ color })
      );
      mesh.position.set(x, y, z);
      mesh.name = name;
      scene.add(mesh);
      return mesh;
    };

    // Table
    createBox(8, 0.6, 5, 0x8b4513, 0, 3.5, 0, "table");
    const leg = 0x4e342e;
    createBox(0.4, 3, 0.4, leg, -3.5, 1.5, -2, "table");
    createBox(0.4, 3, 0.4, leg, 3.5, 1.5, -2, "table");
    createBox(0.4, 3, 0.4, leg, -3.5, 1.5, 2, "table");
    createBox(0.4, 3, 0.4, leg, 3.5, 1.5, 2, "table");

    createBox(1, 1.5, 0.5, 0xffd700, -10, 5, -11.4, "switch");
    createBox(4, 8, 0.5, 0x5d4037, 10, 4, -11.4, "door");

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handleClick = (e) => {
      if (!drill.current.isActive) return;

      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(scene.children);
      if (!hits.length) return;

      const obj = hits[0].object;

      if (obj.name === "switch" && !drill.current.switchOff) {
        drill.current.switchOff = true;
        drill.current.score += 50;
        setScore((s) => s + 50);
        setInstruction("DROP, COVER, AND HOLD");
        obj.material.color.setHex(0x4caf50);
      } else if (obj.name === "table") {
        if (!drill.current.switchOff) {
          setCenterWarning("⚠️ TURN OFF POWER FIRST!");
          setTimeout(() => setCenterWarning(""), 2000);
        } else {
          drill.current.covered = true;
          drill.current.score += 50;
          setScore((s) => s + 50);
          setInstruction("WAIT UNTIL SHAKING STOPS");
        }
      } else if (obj.name === "door") {
        if (drill.current.timeRemaining > 20) {
          setCenterWarning("❌ DO NOT RUN DURING SHAKING!");
          setTimeout(() => setCenterWarning(""), 2000);
        } else {
          drill.current.isActive = false;
          stopSound();
          setShowOverlay(true);
        }
      }
    };

    window.addEventListener("mousedown", handleClick);

    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      if (drill.current.isActive) {
        camera.position.x = anchor.x + (Math.random() - 0.5) * 0.12;
        camera.position.y = anchor.y + (Math.random() - 0.5) * 0.12;

        drill.current.timeRemaining -= 0.05;
        setTimerDisplay(Math.max(0, drill.current.timeRemaining));

        if (drill.current.timeRemaining <= 0) {
          drill.current.isActive = false;
          stopSound();
          setShowOverlay(true);
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener("mousedown", handleClick);
      cancelAnimationFrame(animationId);
      stopSound();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div style={styles.container}>
      <button onClick={() => navigate("/student")} style={styles.backBtn}>←</button>

      {!drillStarted && (
        <div style={styles.overlayStart}>
          <div style={styles.card}>
            <h2 style={{ color: "#d32f2f" }}>⚠️ EARTHQUAKE ALERT</h2>
            <p>An earthquake has started. Take the correct safety actions.</p>
            <button style={styles.btn} onClick={startDrill}>START DRILL</button>
          </div>
        </div>
      )}

      <div style={styles.hud}>
        <div style={{ fontSize: 20, fontWeight: "bold", color: "#d32f2f" }}>
          EARTHQUAKE EMERGENCY
        </div>
        <div style={{ marginTop: 5, fontWeight: "bold" }}>{instruction}</div>
      </div>

      {centerWarning && <div style={styles.warningBox}>{centerWarning}</div>}

      <div style={styles.timerTrack}>
        <div style={{ ...styles.timerFill, width: `${timerDisplay}%` }} />
      </div>

      {showOverlay && (
        <div style={styles.overlay}>
          <div style={styles.card}>
            <h1>{score === 100 ? "WELL DONE!" : "TRY AGAIN"}</h1>
            <h2 style={{ fontSize: 60 }}>{score} XP</h2>
            <button style={styles.btn} onClick={() => window.location.reload()}>
              RETRY
            </button>
            <button
              style={{ ...styles.btn, background: "#444" }}
              onClick={() => navigate("/student")}
            >
              HUB
            </button>
          </div>
        </div>
      )}

      <div ref={mountRef} style={{ width: "100%", height: "100%" }} />
    </div>
  );
};

const styles = {
  container: { width: "100vw", height: "100vh", position: "relative", background: "#000" },
  overlayStart: { position: "absolute", inset: 0, background: "rgba(0,0,0,0.85)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 2000 },
  backBtn: { position: "absolute", top: 20, left: 20, zIndex: 3000, background: "#000", color: "#fff", border: "none", borderRadius: "50%", width: 45, height: 45, cursor: "pointer" },
  hud: { position: "absolute", top: 25, left: "50%", transform: "translateX(-50%)", background: "white", padding: "15px 40px", borderRadius: 15, textAlign: "center", zIndex: 150, border: "2px solid #d32f2f", minWidth: "400px" },
  warningBox: { position: "absolute", top: "45%", left: "50%", transform: "translate(-50%, -50%)", background: "#d32f2f", color: "white", padding: "25px 50px", borderRadius: 10, zIndex: 500, fontWeight: "bold" },
  timerTrack: { position: "absolute", bottom: 0, width: "100%", height: 18, background: "#eee", zIndex: 100 },
  timerFill: { height: "100%", background: "#d32f2f", transition: "width 0.1s linear" },
  overlay: { position: "absolute", inset: 0, background: "rgba(0,0,0,0.85)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 },
  card: { background: "white", padding: 60, borderRadius: 25, textAlign: "center" },
  btn: { margin: 10, padding: "15px 35px", background: "#2e7d32", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontWeight: "bold", fontSize: 18 }
};

export default EarthquakeDrill;
