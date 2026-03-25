import React, { useState } from "react";

const EarthquakeQuiz = () => {
  const [step, setStep] = useState("video"); 
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isLocked, setIsLocked] = useState(false);

  const videoId = "SiB0qRJq_h0"; 

  const questions = [
    { q: "What is the best thing to do the moment you feel the ground shake?", options: ["Run outside quickly", "Drop, Cover, and Hold On", "Hide in a closet", "Call for help immediately"], answer: 1, difficulty: "Easy", points: 5 },
    { q: "Why should you stay away from windows during an earthquake?", options: ["The view is distracting", "The glass might break and hurt you", "Windows make the ground shake more", "Fresh air is bad during a quake"], answer: 1, difficulty: "Easy", points: 5 },
    { q: "If you are outside when the shaking starts, where should you go?", options: ["Under a tall tree", "Next to a big building", "An open area away from power lines", "Inside a car under a bridge"], answer: 2, difficulty: "Easy", points: 5 },
    { q: "What should you do if you are in bed when an earthquake happens?", options: ["Run to the kitchen", "Stay in bed and cover your head with a pillow", "Hide under the bed frame", "Jump out of the window"], answer: 1, difficulty: "Medium", points: 10 },
    { q: "Why should you NOT use an elevator during or after an earthquake?", options: ["It moves too slowly", "The power might go out and trap you", "Elevators are only for adults", "It is better to use the roof"], answer: 1, difficulty: "Medium", points: 10 },
    { q: "What is an 'Aftershock'?", options: ["The very first shake", "A smaller earthquake that happens later", "The sound a building makes", "A type of emergency whistle"], answer: 1, difficulty: "Medium", points: 10 },
    { q: "What is the most important thing to have in your emergency water kit?", options: ["1 cup of water", "1 gallon of water per person for each day", "A bottle of soda", "Just a straw"], answer: 1, difficulty: "Medium", points: 10 },
    { q: "If you are in a classroom, where is the safest place to hide?", options: ["In the middle of the hallway", "Under your sturdy desk or table", "Right next to the whiteboard", "In the teacher's small cupboard"], answer: 1, difficulty: "Hard", points: 20 },
    { q: "What should you do if you are in a car during an earthquake?", options: ["Drive faster to get home", "Stop the car in a clear area and stay inside", "Get out and run on the road", "Park under a big bridge"], answer: 1, difficulty: "Hard", points: 20 },
    { q: "After the shaking stops, what is the first thing you should do?", options: ["Start playing games", "Check yourself for injuries and listen to teachers", "Run around to see the damage", "Light a candle to see better"], answer: 1, difficulty: "Hard", points: 20 }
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
      } else {
        setStep("result");
      }
    }, 1500);
  };

  const getDifficultyColor = (diff) => {
    if (diff === "Easy") return "#00FFCC"; // Bright Neon Mint
    if (diff === "Medium") return "#FFD700"; // Bright Gold
    return "#FF4D4D"; // Bright Red
  };

  return (
    <div style={fullPageLayout}>
      <div style={mainShell}>
        {/* TOP HEADER */}
        <div style={topNav}>
          <span style={logoText}>SCHOOL SAFETY <span style={goldText}>DASHBOARD</span></span>
          {step !== "video" && (
            <div style={statsContainer}>
              <span style={statItem}>TOTAL POINTS: <b style={goldText}>{totalScore}</b></span>
              <span style={statItem}>QUESTION: <b>{currentQuestion + 1}/10</b></span>
            </div>
          )}
        </div>

        {/* CONTENT AREA */}
        <div style={contentSection}>
          {step === "video" && (
            <div style={fadeEffect}>
              <h2 style={heroTitle}>Earthquake Safety Lesson</h2>
              <p style={heroSub}>Watch this important video first, then start your quiz!</p>
              <div style={videoFrame}>
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${videoId}?modestbranding=1&rel=0`}
                  title="Training Video"
                  frameBorder="0"
                  allowFullScreen
                />
              </div>
              <button style={goldBtn} onClick={() => setStep("quiz")}>START MY QUIZ</button>
            </div>
          )}

          {step === "quiz" && (
            <div style={fadeEffect}>
              <div style={qMeta}>
                <span style={{...tag, color: getDifficultyColor(questions[currentQuestion].difficulty)}}>
                  {questions[currentQuestion].difficulty.toUpperCase()} LEVEL • {questions[currentQuestion].points} POINTS
                </span>
              </div>
              <h2 style={qTitle}>{questions[currentQuestion].q}</h2>
              
              <div style={optionsGrid}>
                {questions[currentQuestion].options.map((opt, i) => {
                  const isCorrect = i === questions[currentQuestion].answer;
                  const isSelected = selectedOption === i;
                  
                  let dynamicStyle = optionCard;
                  if (isLocked) {
                    if (isCorrect) dynamicStyle = {...optionCard, ...correctCard};
                    else if (isSelected) dynamicStyle = {...optionCard, ...wrongCard};
                  }

                  return (
                    <button key={i} disabled={isLocked} style={dynamicStyle} onClick={() => handleOptionClick(i)}>
                      <span style={optLetter}>{String.fromCharCode(65 + i)}</span>
                      {opt}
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
                <span style={ptsLabel}>POINTS EARNED</span>
              </div>
              <p style={heroSub}>
                {totalScore >= 80 ? "You are a Safety Superhero! 🏆" : "Great job! Keep practicing! 👍"}
              </p>
              <button style={goldBtn} onClick={() => window.location.reload()}>RETRY LESSON</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- CLASSY & BRIGHT STYLING ---
const fullPageLayout = { minHeight: "100vh", width: "100vw", background: "#0a0e14", display: "flex", justifyContent: "center", alignItems: "center", padding: "20px", boxSizing: "border-box" };
const mainShell = { width: "100%", maxWidth: "1200px", minHeight: "85vh", background: "#141a23", borderRadius: "12px", border: "1px solid #334155", display: "flex", flexDirection: "column", overflow: "hidden" };
const topNav = { padding: "20px 40px", borderBottom: "1px solid #334155", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#1a222d" };
const logoText = { letterSpacing: "2px", fontWeight: "600", fontSize: "16px", color: "#FFFFFF" }; // Bright White
const goldText = { color: "#FFD700", fontWeight: "bold" };
const statsContainer = { display: "flex", gap: "30px", color: "#FFFFFF" };
const statItem = { fontSize: "14px" };
const contentSection = { flex: 1, padding: "40px 80px", display: "flex", flexDirection: "column", justifyContent: "center" };
const heroTitle = { fontSize: "36px", fontWeight: "700", marginBottom: "10px", textAlign: "center", color: "#FFFFFF" };
const heroSub = { textAlign: "center", color: "#CBD5E1", marginBottom: "30px", fontSize: "18px" };
const videoFrame = { width: "100%", maxWidth: "900px", aspectRatio: "16/9", background: "#000", borderRadius: "8px", margin: "0 auto 30px", border: "2px solid #334155" };
const goldBtn = { alignSelf: "center", background: "#FFD700", color: "#000", border: "none", padding: "15px 40px", borderRadius: "4px", cursor: "pointer", fontSize: "16px", fontWeight: "bold", margin: "0 auto", display: "block" };
const qMeta = { marginBottom: "15px" };
const tag = { fontSize: "14px", fontWeight: "800", letterSpacing: "1px" };
const qTitle = { fontSize: "28px", fontWeight: "600", color: "#FFFFFF", marginBottom: "40px", lineHeight: "1.5" };
const optionsGrid = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" };
const optionCard = { background: "#1e293b", border: "1px solid #475569", padding: "25px", color: "#F8FAFC", textAlign: "left", borderRadius: "8px", cursor: "pointer", fontSize: "18px", display: "flex", alignItems: "center", gap: "20px", fontWeight: "500" };
const optLetter = { color: "#FFD700", fontWeight: "bold", fontSize: "20px", borderRight: "1px solid #475569", paddingRight: "15px" };
const correctCard = { borderColor: "#00FFCC", background: "rgba(0, 255, 204, 0.15)", color: "#00FFCC" };
const wrongCard = { borderColor: "#FF4D4D", background: "rgba(255, 77, 77, 0.15)", color: "#FF4D4D" };
const fadeEffect = { animation: "fadeIn 0.6s ease-in-out" };
const scoreCircle = { width: "180px", height: "180px", border: "4px solid #FFD700", borderRadius: "50%", margin: "0 auto 20px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" };
const finalScore = { fontSize: "64px", fontWeight: "800", color: "#FFD700" };
const ptsLabel = { fontSize: "12px", color: "#FFFFFF", fontWeight: "bold" };

export default EarthquakeQuiz;