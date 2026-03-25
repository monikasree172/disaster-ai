import React, { useState } from "react";

const FireQuiz = () => {
  const [step, setStep] = useState("video"); 
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isLocked, setIsLocked] = useState(false);

  // CORRECT FIRE VIDEO ID
  const videoId = "cnn-yvszLXE"; 

  const questions = [
    { q: "What should you do if you hear the fire alarm at school?", options: ["Hide under your desk", "Line up quietly and follow the teacher", "Run as fast as you can to the exit", "Pack your bag first"], answer: 1, difficulty: "Easy", points: 5 },
    { q: "If there is smoke in the air, how should you move?", options: ["Walk normally", "Crawl low under the smoke", "Jump over it", "Run with your eyes closed"], answer: 1, difficulty: "Easy", points: 5 },
    { q: "What is the very first thing you do if your clothes catch fire?", options: ["Run for water", "Stop, Drop, and Roll", "Take them off quickly", "Wave your arms"], answer: 1, difficulty: "Easy", points: 5 },
    { q: "Before opening a closed door during a fire, what should you do?", options: ["Open it fast to check", "Touch it with the back of your hand to see if it's hot", "Kick it down", "Listen for music"], answer: 1, difficulty: "Medium", points: 10 },
    { q: "Where should you go once you are outside the burning building?", options: ["To your car", "To the meeting place your teacher told you", "Back inside to get your toys", "To the nearest park"], answer: 1, difficulty: "Medium", points: 10 },
    { q: "Why should you never hide in a closet or under a bed during a fire?", options: ["It is too dark", "Firefighters won't be able to find you", "The fire likes closets", "It is too small"], answer: 1, difficulty: "Medium", points: 10 },
    { q: "What number should you call for the Fire Department?", options: ["000", "911", "100", "555"], answer: 1, difficulty: "Medium", points: 10 },
    { q: "If your exit is blocked by fire, what is the best move?", options: ["Try to jump through the fire", "Close the door and put a wet cloth at the bottom", "Break the floor", "Hide in the bathroom sink"], answer: 1, difficulty: "Hard", points: 20 },
    { q: "What is a 'Fire Drill' for?", options: ["To have a break from class", "To practice how to get out safely and fast", "To meet the firefighters", "To learn how to use a hose"], answer: 1, difficulty: "Hard", points: 20 },
    { q: "What should you do if you see matches or a lighter on the ground?", options: ["Pick them up and play", "Don't touch them and tell an adult", "Give them to a friend", "Hide them in your pocket"], answer: 1, difficulty: "Hard", points: 20 }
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
          <span style={styles.logoText}>FIRE SAFETY <span style={styles.goldText}>DASHBOARD</span></span>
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
              <h2 style={styles.heroTitle}>Fire Readiness Lesson</h2>
              <p style={styles.heroSub}>Watch carefully to learn how to escape a fire safely!</p>
              <div style={styles.videoFrame}>
                <iframe width="100%" height="100%" src={`https://www.youtube.com/embed/${videoId}?modestbranding=1&rel=0`} title="Fire Video" frameBorder="0" allowFullScreen />
              </div>
              <button style={styles.goldBtn} onClick={() => setStep("quiz")}>START FIRE QUIZ</button>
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
              <h1 style={styles.heroTitle}>Training Complete!</h1>
              <div style={styles.scoreCircle}><span style={styles.finalScore}>{totalScore}</span><span style={styles.ptsLabel}>POINTS EARNED</span></div>
              <button style={styles.goldBtn} onClick={() => window.location.reload()}>RETRY LESSON</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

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

export default FireQuiz;