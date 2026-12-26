import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function AuthModal({ mode: initialMode, onClose, onSuccess }) {
  const { login, signup, loginAsGuest } = useAuth();
  const [mode, setMode] = useState(initialMode || 'login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim()) {
      setError('Please enter a username.');
      return;
    }
    if (mode === 'login') {
      login(username, password);
    } else {
      signup(username, email);
    }
    onSuccess();
  };

  const handleGuest = () => {
    loginAsGuest();
    onSuccess();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="auth-header">
          <div className="auth-logo">Blooket</div>
          <h2>{mode === 'login' ? 'Welcome Back!' : 'Create Your Account'}</h2>
          <p>{mode === 'login' ? 'Login to access your Blooks & Sets' : 'Join and get 200 bonus Tokens!'}</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && <div className="auth-error">{error}</div>}
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="e.g. BlookMaster"
              value={username}
              onChange={(e) => { setUsername(e.target.value); setError(''); }}
              autoFocus
            />
          </div>

          {mode === 'signup' && (
            <div className="form-group">
              <label>Email (optional)</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          )}

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-auth-submit">
            {mode === 'login' ? 'Login' : 'Sign Up & Get 200 🪙'}
          </button>
        </form>

        <div className="auth-divider"><span>or</span></div>

        <button className="btn-guest" onClick={handleGuest}>
          👤 Continue as Guest
        </button>

        <div className="auth-switch">
          {mode === 'login' ? (
            <>Don&apos;t have an account? <button onClick={() => setMode('signup')}>Sign Up</button></>
          ) : (
            <>Already have an account? <button onClick={() => setMode('login')}>Login</button></>
          )}
        </div>
      </div>
    </div>
  );
}
