import React, { useState } from "react";

const FloodQuiz = () => {
  const [step, setStep] = useState("video"); 
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isLocked, setIsLocked] = useState(false);

  // CORRECT FLOOD VIDEO ID
  const videoId = "43M5mZuzHF8";

  const questions = [
    { q: "What should you do if there is a flood warning in your area?", options: ["Go outside to play in the rain", "Move to higher ground immediately", "Stay in the basement", "Go to the river to watch"], answer: 1, difficulty: "Easy", points: 5 },
    { q: "Is it safe to walk through moving flood water?", options: ["Yes, if it's shallow", "No, even 6 inches of water can knock you down", "Only if you have boots", "Yes, it is just water"], answer: 1, difficulty: "Easy", points: 5 },
    { q: "What should you do if you see a road covered in flood water?", options: ["Try to swim across", "Turn around, don't drown!", "Walk through slowly", "Drive through it fast"], answer: 1, difficulty: "Easy", points: 5 },
    { q: "Why is flood water dangerous to touch?", options: ["It is too cold", "It can be dirty and have germs or chemicals", "It makes your skin blue", "It is very salty"], answer: 1, difficulty: "Medium", points: 10 },
    { q: "If you are trapped in a building by flood water, where should you go?", options: ["The basement", "The highest floor or the roof", "The kitchen", "Under the stairs"], answer: 1, difficulty: "Medium", points: 10 },
    { q: "What should you have ready in a 'Go Bag' for a flood?", options: ["Video games", "Water, food, and a flashlight", "Heavy rocks", "Extra pillows"], answer: 1, difficulty: "Medium", points: 10 },
    { q: "What should you do with electrical items if your house is flooding?", options: ["Turn them all on", "Don't touch them if you are wet or standing in water", "Put them on the floor", "Use them to call friends"], answer: 1, difficulty: "Medium", points: 10 },
    { q: "How much water per person should you keep for emergencies?", options: ["One small cup", "One gallon per day", "A whole swimming pool", "None, just drink rain"], answer: 1, difficulty: "Hard", points: 20 },
    { q: "What is a 'Flash Flood'?", options: ["A flood that happens very slowly", "A flood that happens very fast without warning", "A flood with lots of lightning", "A flood that only happens at night"], answer: 1, difficulty: "Hard", points: 20 },
    { q: "Who should you listen to for flood safety instructions?", options: ["Your younger brother", "Teachers, parents, and emergency experts", "The neighbor's cat", "No one"], answer: 1, difficulty: "Hard", points: 20 }
  ];

  const handleOptionClick = (index) => {
    if (isLocked) return;
    setSelectedOption(index);
    setIsLocked(true);
    if (index === questions[currentQuestion].answer) setTotalScore(totalScore + questions[currentQuestion].points);
    setTimeout(() => {
      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(null);
        setIsLocked(false);
      } else { setStep("result"); }
    }, 1500);
  };

  const getDifficultyColor = (diff) => {
    if (diff === "Easy") return "#00FFCC"; 
    if (diff === "Medium") return "#FFD700"; 
    return "#FF4D4D"; 
  };

  return (
    <div style={styles.fullPageLayout}>
      <div style={styles.mainShell}>
        <div style={styles.topNav}>
          <span style={styles.logoText}>FLOOD SAFETY <span style={styles.goldText}>DASHBOARD</span></span>
          {step !== "video" && (
            <div style={styles.statsContainer}>
              <span style={styles.statItem}>TOTAL POINTS: <b style={styles.goldText}>{totalScore}</b></span>
              <span style={styles.statItem}>QUESTION: <b>{currentQuestion + 1}/10</b></span>
            </div>
          )}
        </div>
        <div style={styles.contentSection}>
          {step === "video" && (
            <div style={styles.fadeEffect}>
              <h2 style={styles.heroTitle}>Flood Safety Lesson</h2>
              <p style={styles.heroSub}>Learn how to stay dry and safe during big rains!</p>
              <div style={styles.videoFrame}>
                <iframe width="100%" height="100%" src={`https://www.youtube.com/embed/${videoId}?modestbranding=1&rel=0`} title="Flood Video" frameBorder="0" allowFullScreen />
              </div>
              <button style={styles.goldBtn} onClick={() => setStep("quiz")}>START FLOOD QUIZ</button>
            </div>
          )}
          {step === "quiz" && (
            <div style={styles.fadeEffect}>
              <div style={styles.qMeta}><span style={{...styles.tag, color: getDifficultyColor(questions[currentQuestion].difficulty)}}>{questions[currentQuestion].difficulty.toUpperCase()} LEVEL • {questions[currentQuestion].points} POINTS</span></div>
              <h2 style={styles.qTitle}>{questions[currentQuestion].q}</h2>
              <div style={styles.optionsGrid}>
                {questions[currentQuestion].options.map((opt, i) => {
                  const isCorrect = i === questions[currentQuestion].answer;
                  const isSelected = selectedOption === i;
                  let cardStyle = {...styles.optionCard};
                  if (isLocked) {
                    if (isCorrect) cardStyle = {...cardStyle, ...styles.correctCard};
                    else if (isSelected) cardStyle = {...cardStyle, ...styles.wrongCard};
                  }
                  return (
                    <button key={i} disabled={isLocked} style={cardStyle} onClick={() => handleOptionClick(i)}>
                      <span style={styles.optLetter}>{String.fromCharCode(65 + i)}</span>{opt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          {step === "result" && (
            <div style={styles.fadeEffect}>
              <h1 style={styles.heroTitle}>Great Work!</h1>
              <div style={styles.scoreCircle}><span style={styles.finalScore}>{totalScore}</span><span style={styles.ptsLabel}>POINTS EARNED</span></div>
              <button style={styles.goldBtn} onClick={() => window.location.reload()}>RETRY LESSON</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Styles remain the same for consistent layout
const styles = {
  fullPageLayout: { minHeight: "100vh", width: "100vw", background: "#0a0e14", display: "flex", justifyContent: "center", alignItems: "center", padding: "20px", boxSizing: "border-box" },
  mainShell: { width: "100%", maxWidth: "1200px", minHeight: "85vh", background: "#141a23", borderRadius: "12px", border: "1px solid #334155", display: "flex", flexDirection: "column", overflow: "hidden" },
  topNav: { padding: "20px 40px", borderBottom: "1px solid #334155", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#1a222d" },
  logoText: { letterSpacing: "2px", fontWeight: "600", fontSize: "16px", color: "#FFFFFF" },
  goldText: { color: "#FFD700", fontWeight: "bold" },
  statsContainer: { display: "flex", gap: "30px", color: "#FFFFFF" },
  statItem: { fontSize: "14px" },
  contentSection: { flex: 1, padding: "40px 80px", display: "flex", flexDirection: "column", justifyContent: "center" },
  heroTitle: { fontSize: "36px", fontWeight: "700", marginBottom: "10px", textAlign: "center", color: "#FFFFFF" },
  heroSub: { textAlign: "center", color: "#CBD5E1", marginBottom: "30px", fontSize: "18px" },
  videoFrame: { width: "100%", maxWidth: "900px", aspectRatio: "16/9", background: "#000", borderRadius: "8px", margin: "0 auto 30px", border: "2px solid #334155" },
  goldBtn: { alignSelf: "center", background: "#FFD700", color: "#000", border: "none", padding: "15px 40px", borderRadius: "4px", cursor: "pointer", fontSize: "16px", fontWeight: "bold", margin: "0 auto", display: "block" },
  qMeta: { marginBottom: "15px" },
  tag: { fontSize: "14px", fontWeight: "800", letterSpacing: "1px" },
  qTitle: { fontSize: "28px", fontWeight: "600", color: "#FFFFFF", marginBottom: "40px", lineHeight: "1.5" },
  optionsGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" },
  optionCard: { background: "#1e293b", border: "1px solid #475569", padding: "25px", color: "#F8FAFC", textAlign: "left", borderRadius: "8px", cursor: "pointer", fontSize: "18px", display: "flex", alignItems: "center", gap: "20px", fontWeight: "500" },
  optLetter: { color: "#FFD700", fontWeight: "bold", fontSize: "20px", borderRight: "1px solid #475569", paddingRight: "15px" },
  correctCard: { borderColor: "#00FFCC", background: "rgba(0, 255, 204, 0.15)", color: "#00FFCC" },
  wrongCard: { borderColor: "#FF4D4D", background: "rgba(255, 77, 77, 0.15)", color: "#FF4D4D" },
  scoreCircle: { width: "180px", height: "180px", border: "4px solid #FFD700", borderRadius: "50%", margin: "0 auto 20px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" },
  finalScore: { fontSize: "64px", fontWeight: "800", color: "#FFD700" },
  ptsLabel: { fontSize: "12px", color: "#FFFFFF", fontWeight: "bold" },
  fadeEffect: { animation: "fadeIn 0.6s ease-in-out" }
};

export default FloodQuiz;