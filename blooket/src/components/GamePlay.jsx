import React, { useState, useEffect, useMemo } from 'react';
import { BLOOKS, BOT_NAMES, GAME_MODES } from '../data/blooketData';
import { useAuth } from '../context/AuthContext';

const ANSWER_COLORS = ['#e74c3c', '#3498db', '#f39c12', '#2ecc71'];

export default function GamePlay({ config, onExit }) {
  const { recordGameResult } = useAuth();
  const { set, mode, nickname, blookId, durationSeconds = 60 } = config;
  const modeInfo = GAME_MODES.find((m) => m.id === mode) || GAME_MODES[0];

  const [timeLeft, setTimeLeft] = useState(durationSeconds);
  const [qIndex, setQIndex] = useState(0);
  const [phase, setPhase] = useState('question'); // 'question' | 'feedback' | 'chest' | 'gameover'
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [chestResult, setChestResult] = useState(null);
  const [rewardsRecorded, setRewardsRecorded] = useState(false);

  const [bots, setBots] = useState(() =>
    [...BOT_NAMES, 'UzbekGamer', 'TashkentPro'].slice(0, 10).map((name, i) => ({
      name,
      emoji: BLOOKS[(i + 3) % BLOOKS.length].emoji,
      score: Math.floor(Math.random() * 40),
    }))
  );

  const currentQuestion = useMemo(() => {
    const questions = set.questions || [];
    return questions[qIndex % questions.length];
  }, [set, qIndex]);

  // Countdown timer
  useEffect(() => {
    if (phase === 'gameover') return;
    if (timeLeft <= 0) {
      setPhase('gameover');
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, phase]);

  // Simulate bots earning points
  useEffect(() => {
    if (phase === 'gameover') return;
    const botTimer = setInterval(() => {
      setBots((prev) =>
        prev.map((b) => ({
          ...b,
          score: b.score + (Math.random() > 0.45 ? Math.floor(Math.random() * 35) + 10 : 0),
        }))
      );
    }, 2500);
    return () => clearInterval(botTimer);
  }, [phase]);

  // Record tokens when game ends
  useEffect(() => {
    if (phase === 'gameover' && !rewardsRecorded) {
      const allPlayers = [
        { name: nickname, score, isMe: true },
        ...bots.map((b) => ({ ...b, isMe: false })),
      ].sort((a, b) => b.score - a.score);
      const rank = allPlayers.findIndex((p) => p.isMe) + 1;
      const tokensEarned = Math.max(10, Math.floor(score / 10) + (rank === 1 ? 25 : 5));
      recordGameResult({ tokensEarned, won: rank === 1 });
      setRewardsRecorded(true);
    }
  }, [phase, rewardsRecorded, nickname, score, bots, recordGameResult]);

  const handleAnswer = (idx) => {
    if (phase !== 'question') return;
    const correct = idx === currentQuestion.correct;
    setIsCorrect(correct);

    if (correct) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (mode === 'gold-quest') {
        setPhase('chest');
        return;
      } else if (mode === 'crypto-hack') {
        const mined = 40 + newStreak * 15;
        setScore((s) => s + mined);
      } else {
        // Classic
        setScore((s) => s + 100 + newStreak * 20);
      }
    } else {
      setStreak(0);
    }

    setPhase('feedback');
    setTimeout(() => {
      setQIndex((i) => i + 1);
      setPhase('question');
    }, 900);
  };

  const handleOpenChest = (chestIdx) => {
    const outcomes = [
      { label: '+30 Gold!', fn: (s) => s + 30 },
      { label: '+60 Gold!', fn: (s) => s + 60 },
      { label: 'Double Gold! (x2)', fn: (s) => Math.max(40, s * 2) },
      { label: 'Steal +45 Gold!', fn: (s) => s + 45 },
    ];
    const picked = outcomes[(chestIdx + Math.floor(Math.random() * outcomes.length)) % outcomes.length];
    setScore((s) => picked.fn(s));
    setChestResult(picked.label);

    setTimeout(() => {
      setChestResult(null);
      setQIndex((i) => i + 1);
      setPhase('question');
    }, 1000);
  };

  const leaderboard = [
    { name: nickname, emoji: BLOOKS.find((b) => b.id === blookId)?.emoji || '🐤', score, isMe: true },
    ...bots.map((b) => ({ ...b, isMe: false })),
  ].sort((a, b) => b.score - a.score);

  const myRank = leaderboard.findIndex((p) => p.isMe) + 1;
  const tokensEarned = Math.max(10, Math.floor(score / 10) + (myRank === 1 ? 25 : 5));

  if (phase === 'gameover') {
    return (
      <div className="gameover-page">
        <div className="gameover-card">
          <div className="podium-crown">{myRank === 1 ? '👑' : '🎉'}</div>
          <h1>{myRank === 1 ? '1st Place! Victory!' : `Finished #${myRank}!`}</h1>
          <p className="gameover-mode">{modeInfo.icon} {modeInfo.name} • {set.title}</p>

          <div className="gameover-rewards">
            <div className="reward-pill">Score: <strong>{score}</strong></div>
            <div className="reward-pill">Earned: <strong>+{tokensEarned} 🪙</strong></div>
          </div>

          <div className="final-standings">
            {leaderboard.map((p, i) => (
              <div key={i} className={`standing-row ${p.isMe ? 'me' : ''}`}>
                <span className="rank-num">#{i + 1}</span>
                <span className="rank-emoji">{p.emoji}</span>
                <span className="rank-name">{p.name} {p.isMe && '(You)'}</span>
                <span className="rank-score">{p.score}</span>
              </div>
            ))}
          </div>

          <button className="btn-primary-solid large" onClick={onExit}>
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="gameplay-page">
      {/* Top HUD */}
      <header className="game-hud">
        <div className="hud-left">
          <button className="btn-quit-game" onClick={onExit}>✕ Quit</button>
          <span className="hud-mode">{modeInfo.icon} {modeInfo.name}</span>
        </div>
        <div className="hud-timer">⏱ {timeLeft}s</div>
        <div className="hud-score">
          <span>{mode === 'gold-quest' ? '🪙' : mode === 'crypto-hack' ? '💻' : '⚡'} {score}</span>
          {streak > 1 && <span className="streak-badge">🔥 {streak}</span>}
        </div>
      </header>

      <div className="game-body">
        <div className="game-main-area">
          {phase === 'question' && currentQuestion && (
            <div className="question-stage">
              <div className="question-box">
                <span className="q-counter">Question {qIndex + 1}</span>
                <h2>{currentQuestion.question}</h2>
              </div>
              <div className="answers-grid">
                {currentQuestion.answers.map((ans, idx) => (
                  <button
                    key={idx}
                    className="answer-btn"
                    style={{ background: ANSWER_COLORS[idx % 4] }}
                    onClick={() => handleAnswer(idx)}
                  >
                    {ans}
                  </button>
                ))}
              </div>
            </div>
          )}

          {phase === 'feedback' && (
            <div className={`feedback-stage ${isCorrect ? 'correct' : 'wrong'}`}>
              <div className="feedback-icon">{isCorrect ? '✅' : '❌'}</div>
              <h2>{isCorrect ? 'Correct!' : 'Incorrect!'}</h2>
              <p>{isCorrect ? 'Great job! Keep going!' : `Correct answer: ${currentQuestion.answers[currentQuestion.correct]}`}</p>
            </div>
          )}

          {phase === 'chest' && (
            <div className="chest-stage">
              <h2>✅ Correct! Choose a Chest!</h2>
              {chestResult ? (
                <div className="chest-opened-msg">{chestResult}</div>
              ) : (
                <div className="chests-grid">
                  {[0, 1, 2].map((c) => (
                    <button key={c} className="chest-btn" onClick={() => handleOpenChest(c)}>
                      <span className="chest-emoji">🧰</span>
                      <span>Open Chest</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Live Leaderboard Sidebar */}
        <aside className="game-leaderboard">
          <h3>Leaderboard</h3>
          {leaderboard.map((p, i) => (
            <div key={i} className={`lb-row ${p.isMe ? 'me' : ''}`}>
              <span>#{i + 1} {p.emoji} {p.name}</span>
              <strong>{p.score}</strong>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}
