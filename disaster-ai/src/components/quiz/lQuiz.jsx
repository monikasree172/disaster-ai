/*import React, { useState } from "react";

const LQuiz = () => {
  const [step, setStep] = useState("video"); 
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isLocked, setIsLocked] = useState(false);

  const videoId = "qHsORJg8Meo";

  const questions = [
    { q: "What should you do when you hear thunder?", options: ["Go outside", "Move indoors immediately", "Stand under a tree", "Hold metal objects"], answer: 1, difficulty: "Easy", points: 5 },
    { q: "Which place is safest during lightning?", options: ["Open field", "Under a tree", "Inside a building or car", "Near a fence"], answer: 2, difficulty: "Easy", points: 5 },
    { q: "Why should you avoid tall objects during lightning?", options: ["They fall easily", "Lightning is attracted to height", "They block rain", "They make noise"], answer: 1, difficulty: "Easy", points: 5 },

    { q: "Which device is safe during a lightning storm?", options: ["Wired phone", "Plugged TV", "Mobile phone (not charging)", "Shower"], answer: 2, difficulty: "Medium", points: 10 },
    { q: "Why stay away from windows during lightning?", options: ["Noise", "Glass can shatter and conduct electricity", "Cold air", "Rain enters"], answer: 1, difficulty: "Medium", points: 10 },
    { q: "What should you do if caught outside with no shelter?", options: ["Lie flat", "Run fast", "Crouch low with feet together", "Sit on a rock"], answer: 2, difficulty: "Medium", points: 10 },
    { q: "Why is swimming dangerous during lightning?", options: ["Water attracts lightning", "Water is cold", "Poor visibility", "Slows movement"], answer: 0, difficulty: "Medium", points: 10 },

    { q: "What is the 30-30 lightning rule?", options: ["Wait 30 seconds", "Stay inside 30 hours", "Seek shelter if thunder follows lightning within 30 seconds", "Lightning strikes every 30 miles"], answer: 2, difficulty: "Hard", points: 20 },
    { q: "Why unplug electrical devices during lightning?", options: ["Save power", "Lightning can travel through wiring", "Noise", "Overheating"], answer: 1, difficulty: "Hard", points: 20 },
    { q: "When is it safe to go outside after lightning?", options: ["Immediately", "After rain stops", "30 minutes after last thunder", "When clouds clear"], answer: 2, difficulty: "Hard", points: 20 }
  ];

  const handleOptionClick = (index) => {
    if (isLocked) return;
    setSelectedOption(index);
    setIsLocked(true);
    if (index === questions[currentQuestion].answer) {
      setTotalScore(totalScore + questions[currentQuestion].points);
    }
    setTimeout(() => {
      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(null);
        setIsLocked(false);
      } else setStep("result");
    }, 1500);
  };

  const getDifficultyColor = (d) =>
    d === "Easy" ? "#00FFCC" : d === "Medium" ? "#FFD700" : "#FF4D4D";

  return (
    <div style={fullPageLayout}>
      <div style={mainShell}>
        <div style={topNav}>
          <span style={logoText}>LIGHTNING SAFETY <span style={goldText}>DASHBOARD</span></span>
          {step !== "video" && (
            <div style={statsContainer}>
              <span style={statItem}>TOTAL POINTS: <b style={goldText}>{totalScore}</b></span>
              <span style={statItem}>QUESTION: <b>{currentQuestion + 1}/10</b></span>
            </div>
          )}
        </div>

        <div style={contentSection}>
          {step === "video" && (
            <div style={fadeEffect}>
              <h2 style={heroTitle}>Lightning Safety Lesson</h2>
              <p style={heroSub}>Watch first, then start the quiz.</p>
              <div style={videoFrame}>
                <iframe width="100%" height="100%" src={`https://www.youtube.com/embed/${videoId}`} title="Lightning Video" allowFullScreen />
              </div>
              <button style={goldBtn} onClick={() => setStep("quiz")}>START QUIZ</button>
            </div>
          )}

          {step === "quiz" && (
            <div style={fadeEffect}>
              <div style={qMeta}>
                <span style={{ ...tag, color: getDifficultyColor(questions[currentQuestion].difficulty) }}>
                  {questions[currentQuestion].difficulty.toUpperCase()} • {questions[currentQuestion].points} POINTS
                </span>
              </div>
              <h2 style={qTitle}>{questions[currentQuestion].q}</h2>
              <div style={optionsGrid}>
                {questions[currentQuestion].options.map((opt, i) => {
                  let style = optionCard;
                  if (isLocked) {
                    if (i === questions[currentQuestion].answer) style = { ...optionCard, ...correctCard };
                    else if (i === selectedOption) style = { ...optionCard, ...wrongCard };
                  }
                  return (
                    <button key={i} style={style} disabled={isLocked} onClick={() => handleOptionClick(i)}>
                      <span style={optLetter}>{String.fromCharCode(65 + i)}</span>{opt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === "result" && (
            <div style={fadeEffect}>
              <h1 style={heroTitle}>Well Done!</h1>
              <div style={scoreCircle}>
                <span style={finalScore}>{totalScore}</span>
                <span style={ptsLabel}>POINTS</span>
              </div>
              <button style={goldBtn} onClick={() => window.location.reload()}>RETRY</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* 
const fullPageLayout = { minHeight: "100vh", width: "100vw", background: "#0a0e14", display: "flex", justifyContent: "center", alignItems: "center", padding: "20px" };
const mainShell = { width: "100%", maxWidth: "1200px", minHeight: "85vh", background: "#141a23", borderRadius: "12px", border: "1px solid #334155", display: "flex", flexDirection: "column" };
const topNav = { padding: "20px 40px", borderBottom: "1px solid #334155", display: "flex", justifyContent: "space-between", background: "#1a222d" };
const logoText = { letterSpacing: "2px", color: "#fff", fontWeight: "600" };
const goldText = { color: "#FFD700", fontWeight: "bold" };
const statsContainer = { display: "flex", gap: "30px", color: "#fff" };
const statItem = { fontSize: "14px" };
const contentSection = { flex: 1, padding: "40px 80px", display: "flex", justifyContent: "center", flexDirection: "column" };
const heroTitle = { fontSize: "36px", color: "#fff", textAlign: "center" };
const heroSub = { textAlign: "center", color: "#CBD5E1", marginBottom: "30px" };
const videoFrame = { maxWidth: "900px", aspectRatio: "16/9", margin: "0 auto 30px", border: "2px solid #334155" };
const goldBtn = { background: "#FFD700", padding: "15px 40px", border: "none", fontWeight: "bold", cursor: "pointer", margin: "0 auto" };
const qMeta = { marginBottom: "15px" };
const tag = { fontSize: "14px", fontWeight: "800" };
const qTitle = { fontSize: "28px", color: "#fff", marginBottom: "40px" };
const optionsGrid = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" };
const optionCard = { background: "#1e293b", padding: "25px", color: "#fff", borderRadius: "8px", display: "flex", gap: "20px", cursor: "pointer" };
const optLetter = { color: "#FFD700", fontWeight: "bold", paddingRight: "15px", borderRight: "1px solid #475569" };
const correctCard = { background: "rgba(0,255,204,0.15)", color: "#00FFCC" };
const wrongCard = { background: "rgba(255,77,77,0.15)", color: "#FF4D4D" };
const fadeEffect = { animation: "fadeIn 0.6s ease-in-out" };
const scoreCircle = { width: "180px", height: "180px", border: "4px solid #FFD700", borderRadius: "50%", margin: "0 auto", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" };
const finalScore = { fontSize: "64px", color: "#FFD700", fontWeight: "800" };
const ptsLabel = { fontSize: "12px", color: "#fff" };

export default LQuiz;
*/
import React, { useState } from "react";

const LQuiz = () => {
  const [step, setStep] = useState("video");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isLocked, setIsLocked] = useState(false);

  const videoId = "qHsORJg8Meo";

  const questions = [
    { q: "What should you do when you hear thunder?", options: ["Go outside", "Move indoors immediately", "Stand under a tree", "Hold metal objects"], answer: 1, difficulty: "Easy", points: 5 },
    { q: "Which place is safest during lightning?", options: ["Open field", "Under a tree", "Inside a building or car", "Near a fence"], answer: 2, difficulty: "Easy", points: 5 },
    { q: "Why should you avoid tall objects during lightning?", options: ["They fall easily", "Lightning is attracted to height", "They block rain", "They make noise"], answer: 1, difficulty: "Easy", points: 5 },
    { q: "Which device is safe during a lightning storm?", options: ["Wired phone", "Plugged TV", "Mobile phone (not charging)", "Shower"], answer: 2, difficulty: "Medium", points: 10 },
    { q: "Why stay away from windows during lightning?", options: ["Noise", "Glass can shatter and conduct electricity", "Cold air", "Rain enters"], answer: 1, difficulty: "Medium", points: 10 },
    { q: "What should you do if caught outside with no shelter?", options: ["Lie flat", "Run fast", "Crouch low with feet together", "Sit on a rock"], answer: 2, difficulty: "Medium", points: 10 },
    { q: "Why is swimming dangerous during lightning?", options: ["Water attracts lightning", "Water is cold", "Poor visibility", "Slows movement"], answer: 0, difficulty: "Medium", points: 10 },
    { q: "What is the 30-30 lightning rule?", options: ["Wait 30 seconds", "Stay inside 30 hours", "Seek shelter if thunder follows lightning within 30 seconds", "Lightning strikes every 30 miles"], answer: 2, difficulty: "Hard", points: 20 },
    { q: "Why unplug electrical devices during lightning?", options: ["Save power", "Lightning can travel through wiring", "Noise", "Overheating"], answer: 1, difficulty: "Hard", points: 20 },
    { q: "When is it safe to go outside after lightning?", options: ["Immediately", "After rain stops", "30 minutes after last thunder", "When clouds clear"], answer: 2, difficulty: "Hard", points: 20 }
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
      } else {
        setStep("result");
      }
    }, 1500);
  };

  const getDifficultyColor = (d) => d === "Easy" ? "#00FFCC" : d === "Medium" ? "#FFD700" : "#FF4D4D";

  return (
    <div style={styles.fullPageLayout}>
      <div style={styles.mainShell}>
        <div style={styles.topNav}>
          <span style={styles.logoText}>LIGHTNING SAFETY <span style={styles.goldText}>DASHBOARD</span></span>
          {step !== "video" && (
            <div style={styles.statsContainer}>
              <span style={styles.statItem}>TOTAL POINTS: <b style={styles.goldText}>{totalScore}</b></span>
              <span style={styles.statItem}>QUESTION: <b>{currentQuestion + 1}/{questions.length}</b></span>
            </div>
          )}
        </div>
        <div style={styles.contentSection}>
          {step === "video" ? (
            <div style={styles.fadeEffect}>
              <h2 style={styles.heroTitle}>Lightning Safety Lesson</h2>
              <p style={styles.heroSub}>Watch first, then start the quiz.</p>
              <div style={styles.videoFrame}>
                <iframe width="100%" height="100%" src={`https://www.youtube.com/embed/${videoId}`} title="Lightning Video" frameBorder="0" allowFullScreen />
              </div>
              <button style={styles.goldBtn} onClick={() => setStep("quiz")}>START QUIZ</button>
            </div>
          ) : step === "quiz" ? (
            <div style={styles.fadeEffect}>
              <div style={styles.qMeta}>
                <span style={{ ...styles.tag, color: getDifficultyColor(questions[currentQuestion].difficulty) }}>
                  {questions[currentQuestion].difficulty.toUpperCase()} • {questions[currentQuestion].points} POINTS
                </span>
              </div>
              <h2 style={styles.qTitle}>{questions[currentQuestion].q}</h2>
              <div style={styles.optionsGrid}>
                {questions[currentQuestion].options.map((opt, i) => (
                  <button key={i} disabled={isLocked} onClick={() => handleOptionClick(i)}
                    style={{
                      ...styles.optionCard,
                      ...(isLocked && i === questions[currentQuestion].answer ? styles.correctCard : isLocked && selectedOption === i ? styles.wrongCard : {})
                    }}>
                    <span style={styles.optLetter}>{String.fromCharCode(65 + i)}</span>{opt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div style={styles.fadeEffect}>
              <h1 style={styles.heroTitle}>Well Done!</h1>
              <div style={styles.scoreCircle}>
                <span style={styles.finalScore}>{totalScore}</span>
                <span style={styles.ptsLabel}>POINTS EARNED</span>
              </div>
              <button style={styles.goldBtn} onClick={() => window.location.reload()}>RETRY</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  fullPageLayout: { minHeight: "100vh", width: "100vw", background: "#0a0e14", display: "flex", justifyContent: "center", alignItems: "center", padding: "20px" },
  mainShell: { width: "100%", maxWidth: "1200px", minHeight: "85vh", background: "#141a23", borderRadius: "12px", border: "1px solid #334155", display: "flex", flexDirection: "column", overflow: "hidden" },
  topNav: { padding: "20px 40px", borderBottom: "1px solid #334155", display: "flex", justifyContent: "space-between", background: "#1a222d", alignItems: "center" },
  logoText: { letterSpacing: "2px", color: "#fff", fontWeight: "600" },
  goldText: { color: "#FFD700", fontWeight: "bold" },
  statsContainer: { display: "flex", gap: "30px", color: "#fff" },
  statItem: { fontSize: "14px" },
  contentSection: { flex: 1, padding: "40px 80px", display: "flex", justifyContent: "center", flexDirection: "column" },
  heroTitle: { fontSize: "36px", color: "#fff", textAlign: "center", marginBottom: "10px" },
  heroSub: { textAlign: "center", color: "#CBD5E1", marginBottom: "30px" },
  videoFrame: { width: "100%", maxWidth: "900px", aspectRatio: "16/9", margin: "0 auto 30px", border: "2px solid #334155", borderRadius: "8px", overflow: "hidden" },
  goldBtn: { background: "#FFD700", padding: "15px 40px", border: "none", fontWeight: "bold", cursor: "pointer", margin: "0 auto", display: "block", borderRadius: "4px" },
  qMeta: { marginBottom: "15px" },
  tag: { fontSize: "14px", fontWeight: "800" },
  qTitle: { fontSize: "28px", color: "#fff", marginBottom: "40px" },
  optionsGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" },
  optionCard: { background: "#1e293b", padding: "25px", color: "#fff", borderRadius: "8px", border: "1px solid #334155", display: "flex", gap: "20px", cursor: "pointer", textAlign: "left", fontSize: "18px" },
  optLetter: { color: "#FFD700", fontWeight: "bold", paddingRight: "15px", borderRight: "1px solid #475569" },
  correctCard: { background: "rgba(0,255,204,0.15)", color: "#00FFCC", borderColor: "#00FFCC" },
  wrongCard: { background: "rgba(255,77,77,0.15)", color: "#FF4D4D", borderColor: "#FF4D4D" },
  scoreCircle: { width: "180px", height: "180px", border: "4px solid #FFD700", borderRadius: "50%", margin: "30px auto", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" },
  finalScore: { fontSize: "64px", color: "#FFD700", fontWeight: "800" },
  ptsLabel: { fontSize: "12px", color: "#fff" },
  fadeEffect: { animation: "fadeIn 0.5s ease-in" }
};

export default LQuiz;
