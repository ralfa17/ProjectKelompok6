import React, { createContext, useContext, useEffect, useState } from 'react';

const AUTH_STORAGE_KEY = 'kantinku_user_v1';
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {
      // Abaikan error penyimpanan lokal jika dibatasi browser
    }
  }, [user]);

  /**
   * Login / daftar sederhana menggunakan Email kampus atau NIM.
   * @param {{ identifier: string, name?: string, role?: 'mahasiswa' | 'dosen' | 'staf' }} payload
   */
  const login = ({ identifier, name, role = 'mahasiswa' }) => {
    const cleanIdentifier = identifier.trim();
    const inferredName =
      name?.trim() ||
      (cleanIdentifier.includes('@')
        ? cleanIdentifier.split('@')[0]
        : `Civitas ${cleanIdentifier}`);

    const userData = {
      id: `usr-${cleanIdentifier.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
      identifier: cleanIdentifier,
      name: inferredName,
      role,
    };
    setUser(userData);
    return userData;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth harus dipakai di dalam AuthProvider');
  }
  return ctx;
}
