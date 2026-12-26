import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { BLOOKS, PACKS, RARITY_COLORS } from '../data/blooketData';

export default function Dashboard({ onNavigate, onHostSet, onCreateSet }) {
  const { user, sets, logout, unlockBlook, setAvatar, deleteSet, getBlookById } = useAuth();
  const [activeTab, setActiveTab] = useState('news');
  const [searchQuery, setSearchQuery] = useState('');
  const [openedBlook, setOpenedBlook] = useState(null);
  const [openingPack, setOpeningPack] = useState(null);

  const currentAvatar = getBlookById(user?.avatar || 'chick');

  const handleOpenPack = (pack) => {
    if (user.tokens < pack.cost) {
      alert(`Not enough tokens! You need ${pack.cost} 🪙.`);
      return;
    }
    const packBlooks = BLOOKS.filter((b) => b.pack === pack.name);
    if (packBlooks.length === 0) return;

    // Weighted random selection
    const totalWeight = packBlooks.reduce((sum, b) => sum + (b.chance || 10), 0);
    let rand = Math.random() * totalWeight;
    let selected = packBlooks[0];
    for (const b of packBlooks) {
      rand -= (b.chance || 10);
      if (rand <= 0) {
        selected = b;
        break;
      }
    }

    setOpeningPack(pack);
    setTimeout(() => {
      unlockBlook(selected.id, pack.cost);
      setOpeningPack(null);
      setOpenedBlook(selected);
    }, 650);
  };

  const filteredSets = sets.filter((s) =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const mySets = sets.filter((s) => s.author === user?.username);

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="dash-sidebar">
        <div className="sidebar-logo" onClick={() => setActiveTab('news')}>
          Blooket
        </div>

        <button className="btn-sidebar-play" onClick={() => onNavigate('join')}>
          🎮 Join a Game
        </button>

        <nav className="sidebar-nav">
          <button className={activeTab === 'news' ? 'active' : ''} onClick={() => setActiveTab('news')}>
            📰 News
          </button>
          <button className={activeTab === 'mysets' ? 'active' : ''} onClick={() => setActiveTab('mysets')}>
            📁 My Sets
          </button>
          <button className={activeTab === 'discover' ? 'active' : ''} onClick={() => setActiveTab('discover')}>
            🔍 Discover
          </button>
          <button className={activeTab === 'market' ? 'active' : ''} onClick={() => setActiveTab('market')}>
            🛒 Market
          </button>
          <button className={activeTab === 'blooks' ? 'active' : ''} onClick={() => setActiveTab('blooks')}>
            👾 Blooks
          </button>
          <button className={activeTab === 'stats' ? 'active' : ''} onClick={() => setActiveTab('stats')}>
            📊 Stats
          </button>
          <button className="btn-create-nav" onClick={onCreateSet}>
            ➕ Create Set
          </button>
        </nav>

        <div className="sidebar-bottom">
          <button className="btn-logout" onClick={logout}>
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dash-main">
        {/* Top Bar */}
        <header className="dash-topbar">
          <div className="topbar-title">
            {activeTab === 'news' && 'News & Updates'}
            {activeTab === 'mysets' && 'My Question Sets'}
            {activeTab === 'discover' && 'Discover Sets'}
            {activeTab === 'market' && 'Blook Market'}
            {activeTab === 'blooks' && 'My Blooks'}
            {activeTab === 'stats' && 'Player Stats'}
          </div>
          <div className="topbar-user">
            <div className="token-pill">🪙 {user?.tokens ?? 0}</div>
            <div className="user-pill" onClick={() => setActiveTab('blooks')} title="Click to change Blook">
              <span className="user-avatar-emoji">{currentAvatar.emoji}</span>
              <span className="user-name">{user?.username}</span>
            </div>
          </div>
        </header>

        <div className="dash-content">
          {/* NEWS TAB */}
          {activeTab === 'news' && (
            <div className="news-tab">
              <div className="welcome-banner">
                <div>
                  <h2>Welcome back, {user?.username}! 👋</h2>
                  <p>Ready to host a live game or unlock new Blooks in the Market?</p>
                  <div className="banner-actions">
                    <button className="btn-primary-solid" onClick={() => setActiveTab('discover')}>
                      🚀 Host a Game
                    </button>
                    <button className="btn-secondary-solid" onClick={() => onNavigate('join')}>
                      🎮 Join with Code
                    </button>
                  </div>
                </div>
                <div className="banner-blook">{currentAvatar.emoji}</div>
              </div>

              <div className="news-grid">
                <div className="news-card">
                  <span className="news-tag">NEW MODE</span>
                  <h3>🪙 Gold Quest is Live!</h3>
                  <p>Answer questions to open chests, double your gold, or swap with opponents!</p>
                </div>
                <div className="news-card">
                  <span className="news-tag">MARKET</span>
                  <h3>🐉 Medieval, Space &amp; Bot Packs</h3>
                  <p>Earn Tokens by playing games and open packs to collect Legendary Blooks.</p>
                </div>
                <div className="news-card">
                  <span className="news-tag">CREATOR</span>
                  <h3>➕ Build Custom Sets</h3>
                  <p>Create your own trivia sets and host them immediately with AI bots or friends.</p>
                </div>
              </div>
            </div>
          )}

          {/* DISCOVER & MY SETS */}
          {(activeTab === 'discover' || activeTab === 'mysets') && (
            <div className="sets-tab">
              <div className="sets-toolbar">
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search sets by title or author..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button className="btn-primary-solid" onClick={onCreateSet}>
                  ➕ Create Set
                </button>
              </div>

              <div className="sets-grid">
                {(activeTab === 'mysets' ? mySets : filteredSets).map((set) => (
                  <div key={set.id} className="set-card">
                    <div className="set-cover" style={{ background: set.color || '#0984E3' }}>
                      <span className="set-emoji">{set.coverEmoji || '📚'}</span>
                      <span className="set-q-count">{set.questions.length} Qs</span>
                    </div>
                    <div className="set-body">
                      <h3>{set.title}</h3>
                      <p className="set-meta">by {set.author} • {(set.plays || 0).toLocaleString()} plays</p>
                      <div className="set-actions">
                        <button className="btn-host-set" onClick={() => onHostSet(set)}>
                          ▶ Host / Play
                        </button>
                        {set.author === user?.username && (
                          <button className="btn-delete-set" onClick={() => deleteSet(set.id)} title="Delete Set">
                            🗑️
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                {activeTab === 'mysets' && mySets.length === 0 && (
                  <div className="empty-state">
                    <p>You haven&apos;t created any sets yet.</p>
                    <button className="btn-primary-solid" onClick={onCreateSet}>Create Your First Set</button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* MARKET TAB */}
          {activeTab === 'market' && (
            <div className="market-tab">
              <div className="market-header">
                <p>Open packs using Tokens earned from playing games!</p>
                <div className="token-pill large">Your Balance: 🪙 {user?.tokens ?? 0}</div>
              </div>
              <div className="packs-grid">
                {PACKS.map((pack) => (
                  <div key={pack.id} className="pack-card" style={{ background: pack.gradient }}>
                    <div className="pack-icon">{pack.icon}</div>
                    <h3>{pack.name}</h3>
                    <p>{pack.description}</p>
                    <button
                      className="btn-buy-pack"
                      onClick={() => handleOpenPack(pack)}
                      disabled={user.tokens < pack.cost || openingPack !== null}
                    >
                      {openingPack?.id === pack.id ? 'Opening...' : `Open Pack • 🪙 ${pack.cost}`}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BLOOKS TAB */}
          {activeTab === 'blooks' && (
            <div className="blooks-tab">
              <p className="blooks-hint">Click any unlocked Blook to set it as your active avatar!</p>
              <div className="blooks-grid">
                {BLOOKS.map((blook) => {
                  const count = user?.unlockedBlooks?.[blook.id] || 0;
                  const unlocked = count > 0;
                  const isEquipped = user?.avatar === blook.id;
                  return (
                    <div
                      key={blook.id}
                      className={`blook-item ${unlocked ? 'unlocked' : 'locked'} ${isEquipped ? 'equipped' : ''}`}
                      style={{ background: unlocked ? blook.bg : '#e2e8f0' }}
                      onClick={() => unlocked && setAvatar(blook.id)}
                    >
                      <div className="blook-emoji">{unlocked ? blook.emoji : '🔒'}</div>
                      <div className="blook-name">{blook.name}</div>
                      <div
                        className="blook-rarity"
                        style={{ color: RARITY_COLORS[blook.rarity] || '#333' }}
                      >
                        {blook.rarity}
                      </div>
                      {unlocked && <div className="blook-count">x{count}</div>}
                      {isEquipped && <div className="equipped-badge">Equipped</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STATS TAB */}
          {activeTab === 'stats' && (
            <div className="stats-tab">
              <div className="stats-cards">
                <div className="stat-box">
                  <div className="stat-val">🪙 {user?.tokens ?? 0}</div>
                  <div className="stat-lbl">Tokens</div>
                </div>
                <div className="stat-box">
                  <div className="stat-val">⭐ {user?.xp ?? 0}</div>
                  <div className="stat-lbl">Total XP</div>
                </div>
                <div className="stat-box">
                  <div className="stat-val">🎮 {user?.gamesPlayed ?? 0}</div>
                  <div className="stat-lbl">Games Played</div>
                </div>
                <div className="stat-box">
                  <div className="stat-val">🏆 {user?.wins ?? 0}</div>
                  <div className="stat-lbl">Wins</div>
                </div>
                <div className="stat-box">
                  <div className="stat-val">👾 {Object.keys(user?.unlockedBlooks || {}).length} / {BLOOKS.length}</div>
                  <div className="stat-lbl">Blooks Unlocked</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Pack Opening Result Modal */}
      {openedBlook && (
        <div className="modal-overlay" onClick={() => setOpenedBlook(null)}>
          <div className="pack-result-modal" onClick={(e) => e.stopPropagation()}>
            <div className="result-burst">✨</div>
            <h2>New Blook Unlocked!</h2>
            <div className="result-blook-card" style={{ background: openedBlook.bg }}>
              <span className="result-emoji">{openedBlook.emoji}</span>
            </div>
            <h3>{openedBlook.name}</h3>
            <p className="result-rarity" style={{ color: RARITY_COLORS[openedBlook.rarity] }}>
              {openedBlook.rarity}
            </p>
            <div className="result-actions">
              <button className="btn-primary-solid" onClick={() => { setAvatar(openedBlook.id); setOpenedBlook(null); }}>
                Equip Avatar
              </button>
              <button className="btn-secondary-solid" onClick={() => setOpenedBlook(null)}>
                Awesome!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
