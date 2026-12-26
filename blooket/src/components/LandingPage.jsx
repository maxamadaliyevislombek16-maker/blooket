import React from 'react';

export default function LandingPage({ onNavigate, onOpenAuth }) {
  const speakName = () => {
    if ('speechSynthesis' in window) {
      const utter = new SpeechSynthesisUtterance('Blue-kit');
      utter.rate = 0.95;
      window.speechSynthesis.speak(utter);
    }
  };

  return (
    <div className="landing-page-clean">
      {/* Top Navbar */}
      <header className="clean-nav">
        <div className="blooket-badge-logo" onClick={() => onNavigate('landing')}>
          Blooket
        </div>
        <div className="clean-nav-actions">
          <button className="btn-clean-join" onClick={() => onNavigate('join')}>
            <span className="play-tri">▶</span> Join a game
          </button>
          <button className="btn-clean-login" onClick={() => onOpenAuth('login')}>
            Log in
          </button>
        </div>
      </header>

      {/* Main 3-Column Hero */}
      <main className="clean-hero">
        {/* Left: Owl + Quiz Board with visible question */}
        <div className="hero-left-scene">
          <div className="quiz-board-card">
            <div className="qb-top">
              <div className="qb-question-text">What is 8 × 7?</div>
              <div className="qb-timer-box">15</div>
            </div>
            <div className="qb-answers">
              <div className="qb-ans orange">54</div>
              <div className="qb-ans blue">56</div>
              <div className="qb-ans green">64</div>
              <div className="qb-ans red">48</div>
            </div>
          </div>
          <div className="animated-owl" title="Professor Owl">
            <div className="owl-cap">🎓</div>
            <div className="owl-body">🦉</div>
            <div className="owl-glasses">👓</div>
          </div>
        </div>

        {/* Center: Title + Sign Up */}
        <div className="hero-center-cta">
          <h1 className="clean-hero-title">
            Fun, free, educational<br />games for everyone!
          </h1>
          <button className="btn-clean-signup" onClick={() => onOpenAuth('signup')}>
            Sign up
          </button>
          <button className="pronounced-btn" onClick={speakName} type="button">
            🔊 Pronounced (&quot;Blue-kit&quot;)
          </button>
        </div>

        {/* Right: Animated Chicks & More Characters */}
        <div className="hero-right-scene-wrap">
          <div className="extra-chars-row">
            <span className="mini-char c1">🐉</span>
            <span className="mini-char c2">🦄</span>
            <span className="mini-char c3">👽</span>
            <span className="mini-char c4">🤖</span>
            <span className="mini-char c5">🦊</span>
            <span className="mini-char c6">🐧</span>
          </div>
          <div className="hero-right-scene">
            <div className="chick-desk d1">
              <div className="chick-char">🐤</div>
              <div className="desk-laptop">💻</div>
              <div className="desk-table" />
            </div>
            <div className="chick-desk d2">
              <div className="chick-char">🐤</div>
              <div className="desk-laptop">📱</div>
              <div className="desk-table" />
            </div>
            <div className="chick-desk d3">
              <div className="chick-char">🐤</div>
              <div className="desk-laptop">💻</div>
              <div className="desk-table" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
