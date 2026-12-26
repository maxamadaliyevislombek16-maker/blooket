import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import LandingPage from './components/LandingPage';
import AuthModal from './components/AuthModal';
import Dashboard from './components/Dashboard';
import JoinGame from './components/JoinGame';
import HostLobby from './components/HostLobby';
import GamePlay from './components/GamePlay';
import SetCreator from './components/SetCreator';
import './App.css';

function BlooketApp() {
  const { user } = useAuth();
  const [view, setView] = useState(user ? 'dashboard' : 'landing');
  const [authModal, setAuthModal] = useState(null); // null | 'login' | 'signup'
  const [hostSet, setHostSet] = useState(null);
  const [gameConfig, setGameConfig] = useState(null);

  const effectiveView =
    !user && (view === 'dashboard' || view === 'create' || view === 'host')
      ? 'landing'
      : view === 'landing' && user
        ? 'dashboard'
        : view;

  const handleOpenAuth = (mode) => setAuthModal(mode);
  const handleAuthSuccess = () => {
    setAuthModal(null);
    setView('dashboard');
  };

  const handleHostSet = (set) => {
    setHostSet(set);
    setView('host');
  };

  const handleStartGame = (config) => {
    setGameConfig(config);
    setView('play');
  };

  return (
    <div className="app-root">
      {effectiveView === 'landing' && (
        <LandingPage onNavigate={setView} onOpenAuth={handleOpenAuth} />
      )}

      {effectiveView === 'dashboard' && user && (
        <Dashboard
          onNavigate={setView}
          onHostSet={handleHostSet}
          onCreateSet={() => setView('create')}
        />
      )}

      {effectiveView === 'join' && (
        <JoinGame
          onBack={() => setView(user ? 'dashboard' : 'landing')}
          onStartGame={handleStartGame}
        />
      )}

      {effectiveView === 'host' && hostSet && (
        <HostLobby
          set={hostSet}
          onBack={() => setView('dashboard')}
          onStartGame={handleStartGame}
        />
      )}

      {effectiveView === 'play' && gameConfig && (
        <GamePlay
          config={gameConfig}
          onExit={() => setView(user ? 'dashboard' : 'landing')}
        />
      )}

      {effectiveView === 'create' && (
        <SetCreator
          onBack={() => setView('dashboard')}
          onCreated={() => setView('dashboard')}
        />
      )}

      {authModal && (
        <AuthModal
          mode={authModal}
          onClose={() => setAuthModal(null)}
          onSuccess={handleAuthSuccess}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BlooketApp />
    </AuthProvider>
  );
}
