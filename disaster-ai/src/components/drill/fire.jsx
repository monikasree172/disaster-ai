import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import fireAlarm from "../assets/fire_alarm.mp3";

const FireDrill = () => {
  const mountRef = useRef(null);
  const alarmRef = useRef(null);
  const [gameStarted, setGameStarted] = useState(false);

  const startDrill = () => {
    setGameStarted(true);
    alarmRef.current = new Audio(fireAlarm);
    alarmRef.current.loop = true;
    alarmRef.current.volume = 0.7;
    alarmRef.current.play().catch(() => {});
  };

  useEffect(() => {
    if (!gameStarted) return;

    /* ---------- SCENE ---------- */
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xcae1ff);

    /* ---------- CAMERA (same feel as flood) ---------- */
    const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 14, 26);
    camera.lookAt(0, 3, -8);

    /* ---------- RENDERER ---------- */
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    mountRef.current.appendChild(renderer.domElement);

    /* ---------- LIGHT ---------- */
    scene.add(new THREE.AmbientLight(0xffffff, 1));
    const sun = new THREE.DirectionalLight(0xffffff, 0.6);
    sun.position.set(10, 20, 10);
    scene.add(sun);

    /* ---------- ROOM ---------- */
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x9e9e9e });

    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(36, 0.3, 36),
      new THREE.MeshStandardMaterial({ color: 0x3d2b1f })
    );
    scene.add(floor);

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(36, 14, 0.5), wallMat);
    backWall.position.set(0, 7, -18);
    scene.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.5, 14, 36), wallMat);
    leftWall.position.set(-18, 7, 0);
    scene.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.5, 14, 36), wallMat);
    rightWall.position.set(18, 7, 0);
    scene.add(rightWall);

    /* ---------- SOFA (proper shape) ---------- */
    const sofa = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(8, 1.2, 3), new THREE.MeshStandardMaterial({ color: 0x6d3b1f }));
    const back = new THREE.Mesh(new THREE.BoxGeometry(8, 2.2, 0.6), new THREE.MeshStandardMaterial({ color: 0x6d3b1f }));
    back.position.set(0, 1.1, -1.2);
    sofa.add(seat, back);
    sofa.position.set(3, 0.6, 6);
    scene.add(sofa);

    /* ---------- DESK + LAPTOP ---------- */
    const desk = new THREE.Mesh(new THREE.BoxGeometry(5, 1.6, 3), new THREE.MeshStandardMaterial({ color: 0x4a2c1d }));
    desk.position.set(12, 0.8, -5);
    scene.add(desk);

    const laptop = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.2, 1.2), new THREE.MeshStandardMaterial({ color: 0x000000 }));
    laptop.position.set(12, 1.7, -5);
    scene.add(laptop);

    /* ---------- TV + SWITCH ---------- */
    const tv = new THREE.Mesh(new THREE.BoxGeometry(7, 4, 0.3), new THREE.MeshStandardMaterial({ color: 0x111111 }));
    tv.position.set(3, 7, -17.6);
    scene.add(tv);

    const tvSwitch = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1, 0.3), new THREE.MeshStandardMaterial({ color: 0x555555 }));
    tvSwitch.position.set(6, 3, -17.6);
    scene.add(tvSwitch);

    const tvWire = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(6, 3, -17.4),
        new THREE.Vector3(3, 5, -17.4),
      ]),
      new THREE.LineBasicMaterial({ color: 0x000000 })
    );
    scene.add(tvWire);

    /* ---------- EXIT DOOR ---------- */
    const exitDoor = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 8, 4),
      new THREE.MeshStandardMaterial({ color: 0xff9800, emissive: 0xff9800, emissiveIntensity: 0.3 })
    );
    exitDoor.position.set(-17.7, 4, 6);
    scene.add(exitDoor);

    /* ---------- EXTINGUISHER (beside door) ---------- */
    const extinguisher = new THREE.Mesh(
      new THREE.CylinderGeometry(0.5, 0.5, 2),
      new THREE.MeshStandardMaterial({ color: 0xff0000 })
    );
    extinguisher.position.set(-16, 1, 6);
    scene.add(extinguisher);

    /* ---------- FIRE (flicker effect) ---------- */
    const fireParticles = [];
    for (let i = 0; i < 40; i++) {
      const flame = new THREE.Mesh(
        new THREE.SphereGeometry(0.4),
        new THREE.MeshBasicMaterial({ color: 0xff4500, transparent: true })
      );
      flame.position.set(-12 + Math.random() * 2, 0.5, -12 + Math.random() * 2);
      scene.add(flame);
      fireParticles.push(flame);
    }

    /* ---------- ANIMATION ---------- */
    const animate = () => {
      requestAnimationFrame(animate);

      fireParticles.forEach(f => {
        f.position.y += 0.06;
        f.scale.setScalar(0.8 + Math.random() * 0.6);
        f.material.opacity = 0.6 + Math.random() * 0.4;
        if (f.position.y > 5) f.position.y = 0.5;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      alarmRef.current?.pause();
      renderer.dispose();
    };
  }, [gameStarted]);

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative" }}>
      {!gameStarted && (
        <div style={overlay}>
          <div style={card}>
            <h1>🔥 FIRE DRILL</h1>
            <p>Follow safety steps and evacuate safely</p>
            <button style={btn} onClick={startDrill}>START</button>
          </div>
        </div>
      )}
      <div ref={mountRef} />
    </div>
  );
};

const overlay = {
  position: "absolute",
  inset: 0,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "rgba(255,255,255,0.7)",
  zIndex: 10
};

const card = {
  background: "white",
  padding: "40px",
  borderRadius: "16px",
  textAlign: "center",
  boxShadow: "0 5px 20px rgba(0,0,0,0.2)"
};

const btn = {
  background: "#e74c3c",
  color: "white",
  border: "none",
  padding: "12px 25px",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold"
};

export default FireDrill;
