import React, { useState } from 'react';
import { BLOOKS, DEFAULT_SETS, GAME_MODES } from '../data/blooketData';
import { useAuth } from '../context/AuthContext';

export default function JoinGame({ onBack, onStartGame }) {
  const { user, sets } = useAuth();
  const [step, setStep] = useState('code'); // 'code' | 'name' | 'blook'
  const [gameCode, setGameCode] = useState('');
  const [nickname, setNickname] = useState(user?.username || '');
  const [selectedBlook, setSelectedBlook] = useState(user?.avatar || 'chick');
  const [error, setError] = useState('');

  const handleCodeSubmit = (e) => {
    e.preventDefault();
    const cleaned = gameCode.trim();
    if (cleaned.length < 4) {
      setError('Please enter a valid 6-digit Game ID (e.g. 123456).');
      return;
    }
    setError('');
    setStep('name');
  };

  const handleNameSubmit = (e) => {
    e.preventDefault();
    if (!nickname.trim()) {
      setError('Please enter a nickname!');
      return;
    }
    setError('');
    setStep('blook');
  };

  const handleJoinNow = () => {
    const availableSets = sets.length > 0 ? sets : DEFAULT_SETS;
    const randomSet = availableSets[Math.floor(Math.random() * availableSets.length)];
    const mode = GAME_MODES[0]; // Gold Quest default for quick join
    onStartGame({
      set: randomSet,
      mode: mode.id,
      nickname: nickname.trim() || 'Player',
      blookId: selectedBlook,
      gameCode: gameCode || '123456',
      durationSeconds: 60,
    });
  };

  return (
    <div className="join-page">
      <header className="join-header">
        <button className="btn-back-light" onClick={onBack}>← Back</button>
        <div className="join-logo">Blooket</div>
        <div style={{ width: 70 }} />
      </header>

      <div className="join-card">
        {step === 'code' && (
          <form onSubmit={handleCodeSubmit} className="join-form">
            <h2>Join a Game</h2>
            <p>Enter the Game ID from your host, or use a quick room below.</p>
            {error && <div className="auth-error">{error}</div>}
            <input
              type="text"
              className="join-code-input"
              placeholder="Game ID (e.g. 123456)"
              value={gameCode}
              onChange={(e) => setGameCode(e.target.value)}
              maxLength={8}
              autoFocus
            />
            <button type="submit" className="btn-join-submit">→</button>

            <div className="quick-rooms">
              <span>Quick Join Live Rooms:</span>
              <div className="quick-room-btns">
                <button type="button" onClick={() => { setGameCode('123456'); setStep('name'); }}>
                  🪙 #123456 (Gold Quest)
                </button>
                <button type="button" onClick={() => { setGameCode('789012'); setStep('name'); }}>
                  💻 #789012 (Crypto Hack)
                </button>
              </div>
            </div>
          </form>
        )}

        {step === 'name' && (
          <form onSubmit={handleNameSubmit} className="join-form">
            <h2>Enter Nickname</h2>
            <p>Room #{gameCode}</p>
            {error && <div className="auth-error">{error}</div>}
            <input
              type="text"
              className="join-code-input"
              placeholder="Your Nickname"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              maxLength={16}
              autoFocus
            />
            <button type="submit" className="btn-join-submit">Next →</button>
          </form>
        )}

        {step === 'blook' && (
          <div className="join-blook-step">
            <h2>Choose Your Blook</h2>
            <p>Playing as <strong>{nickname}</strong></p>
            <div className="join-blook-grid">
              {BLOOKS.slice(0, 12).map((b) => (
                <button
                  key={b.id}
                  type="button"
                  className={`join-blook-btn ${selectedBlook === b.id ? 'selected' : ''}`}
                  style={{ background: b.bg }}
                  onClick={() => setSelectedBlook(b.id)}
                >
                  <span>{b.emoji}</span>
                  <small>{b.name}</small>
                </button>
              ))}
            </div>
            <button className="btn-start-now" onClick={handleJoinNow}>
              🚀 Join &amp; Play Now!
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
