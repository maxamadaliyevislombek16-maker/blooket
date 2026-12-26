import React, { useState, useEffect } from 'react';
import { GAME_MODES, BOT_NAMES, BLOOKS } from '../data/blooketData';
import { useAuth } from '../context/AuthContext';

export default function HostLobby({ set, onBack, onStartGame }) {
  const { user } = useAuth();
  const [selectedMode, setSelectedMode] = useState(GAME_MODES[0].id);
  const [duration, setDuration] = useState(60);
  const [gameCode] = useState(() => String(Math.floor(100000 + Math.random() * 900000)));
  const [players, setPlayers] = useState([
    { name: user?.username || 'Host', emoji: BLOOKS.find(b => b.id === user?.avatar)?.emoji || '🐤', isHost: true }
  ]);

  // Simulate many players joining the lobby
  useEffect(() => {
    const timers = [];
    const extraNames = [
      ...BOT_NAMES,
      'UzbekGamer', 'TashkentPro', 'SamarkandFox', 'BukharaStar', 'SpeedRunner'
    ];
    const shuffledBots = extraNames.sort(() => 0.5 - Math.random()).slice(0, 12);
    shuffledBots.forEach((botName, idx) => {
      const t = setTimeout(() => {
        const randomBlook = BLOOKS[Math.floor(Math.random() * BLOOKS.length)];
        setPlayers((prev) => [...prev, { name: botName, emoji: randomBlook.emoji, isHost: false }]);
      }, (idx + 1) * 350);
      timers.push(t);
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  const handleStart = () => {
    onStartGame({
      set,
      mode: selectedMode,
      nickname: user?.username || 'Host',
      blookId: user?.avatar || 'chick',
      gameCode,
      durationSeconds: duration,
    });
  };

  return (
    <div className="host-lobby-page">
      <header className="host-header">
        <button className="btn-back-light" onClick={onBack}>← Back to Sets</button>
        <div className="host-set-title">{set.coverEmoji} {set.title}</div>
        <div className="host-code-badge">Game ID: <strong>{gameCode}</strong></div>
      </header>

      <div className="host-container">
        <div className="host-modes-panel">
          <h2>1. Select Game Mode</h2>
          <div className="modes-list">
            {GAME_MODES.map((m) => (
              <div
                key={m.id}
                className={`mode-card ${selectedMode === m.id ? 'selected' : ''}`}
                style={{ background: m.bg }}
                onClick={() => setSelectedMode(m.id)}
              >
                <div className="mode-icon">{m.icon}</div>
                <div className="mode-info">
                  <h3>{m.name}</h3>
                  <p>{m.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="host-settings">
            <label>
              Game Duration:
              <select value={duration} onChange={(e) => setDuration(Number(e.target.value))}>
                <option value={45}>45 Seconds (Quick)</option>
                <option value={60}>60 Seconds (Standard)</option>
                <option value={90}>90 Seconds (Long)</option>
              </select>
            </label>
          </div>
        </div>

        <div className="host-players-panel">
          <h2>2. Lobby ({players.length} Players)</h2>
          <div className="lobby-players-grid">
            {players.map((p, i) => (
              <div key={i} className="lobby-player-chip">
                <span>{p.emoji}</span>
                <span>{p.name}</span>
                {p.isHost && <small>HOST</small>}
              </div>
            ))}
          </div>

          <button className="btn-host-start" onClick={handleStart}>
            🚀 Start Game Now!
          </button>
        </div>
      </div>
    </div>
  );
}
