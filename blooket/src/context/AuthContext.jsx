import React, { createContext, useContext, useState, useEffect } from 'react';
import { BLOOKS, DEFAULT_SETS } from '../data/blooketData';

const AuthContext = createContext(null);

const STORAGE_KEY_USER = 'blooket_clone_user';
const STORAGE_KEY_SETS = 'blooket_clone_sets';

const DEFAULT_USER = {
  username: 'GuestPlayer',
  email: 'guest@blooket.local',
  tokens: 150,
  xp: 240,
  gamesPlayed: 3,
  wins: 1,
  avatar: 'chick',
  unlockedBlooks: {
    chick: 1,
    chicken: 1,
    cow: 1,
    pig: 1,
    sheep: 1,
    duck: 1,
    dog: 1,
    cat: 1,
  },
  isGuest: true,
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_USER);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [sets, setSets] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SETS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.length >= 50) return parsed;
        const custom = parsed.filter((s) => !DEFAULT_SETS.some((d) => d.id === s.id));
        return [...custom, ...DEFAULT_SETS];
      }
      return DEFAULT_SETS;
    } catch {
      return DEFAULT_SETS;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY_USER);
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_SETS, JSON.stringify(sets));
  }, [sets]);

  const login = (username, password) => {
    const cleanName = username.trim() || 'Player1';
    const newUser = {
      ...DEFAULT_USER,
      username: cleanName,
      email: `${cleanName.toLowerCase().replace(/\s+/g, '')}@blooket.com`,
      isGuest: false,
    };
    setUser(newUser);
    return newUser;
  };

  const signup = (username, email) => {
    const cleanName = username.trim() || 'NewPlayer';
    const newUser = {
      ...DEFAULT_USER,
      username: cleanName,
      email: email || `${cleanName.toLowerCase()}@blooket.com`,
      tokens: 200, // Signup bonus
      isGuest: false,
    };
    setUser(newUser);
    return newUser;
  };

  const loginAsGuest = () => {
    setUser(DEFAULT_USER);
    return DEFAULT_USER;
  };

  const logout = () => {
    setUser(null);
  };

  const addTokens = (amount) => {
    setUser((prev) => {
      if (!prev) return prev;
      return { ...prev, tokens: Math.max(0, prev.tokens + amount) };
    });
  };

  const recordGameResult = ({ tokensEarned, won }) => {
    setUser((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        tokens: prev.tokens + tokensEarned,
        xp: prev.xp + tokensEarned * 2 + (won ? 50 : 15),
        gamesPlayed: prev.gamesPlayed + 1,
        wins: prev.wins + (won ? 1 : 0),
      };
    });
  };

  const unlockBlook = (blookId, cost) => {
    setUser((prev) => {
      if (!prev || prev.tokens < cost) return prev;
      const currentCount = prev.unlockedBlooks[blookId] || 0;
      return {
        ...prev,
        tokens: prev.tokens - cost,
        unlockedBlooks: {
          ...prev.unlockedBlooks,
          [blookId]: currentCount + 1,
        },
      };
    });
  };

  const setAvatar = (blookId) => {
    setUser((prev) => {
      if (!prev) return prev;
      return { ...prev, avatar: blookId };
    });
  };

  const addSet = (newSet) => {
    setSets((prev) => [newSet, ...prev]);
  };

  const deleteSet = (setId) => {
    setSets((prev) => prev.filter((s) => s.id !== setId));
  };

  const getBlookById = (id) => BLOOKS.find((b) => b.id === id) || BLOOKS[0];

  return (
    <AuthContext.Provider
      value={{
        user,
        sets,
        login,
        signup,
        loginAsGuest,
        logout,
        addTokens,
        recordGameResult,
        unlockBlook,
        setAvatar,
        addSet,
        deleteSet,
        getBlookById,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
