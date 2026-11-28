import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { api, getAuthToken, setAuthToken } from '../services/api';
import { auth as firebaseAuth, db as firebaseDb, isFirebaseConfigured } from '../services/firebase';
import type { UserProfile, UserStatus } from '../types';

interface AuthContextValue {
  user: UserProfile | null;
  loading: boolean;
  authProvider: 'firebase' | 'local-sqlite';
  login: (email: string, password: string) => Promise<UserProfile>;
  register: (payload: {
    fullName: string;
    userStatus: UserStatus;
    email: string;
    password: string;
    institution: string;
    noInstitution: boolean;
  }) => Promise<UserProfile>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  setUserProfile: (user: UserProfile) => void;
  requestPasswordReset: (email: string) => Promise<{ message: string; localResetCode?: string }>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const authProvider = isFirebaseConfigured ? 'firebase' : 'local-sqlite';

  const refreshUser = useCallback(async () => {
    if (isFirebaseConfigured && firebaseAuth && firebaseDb) {
      const fbUser = firebaseAuth.currentUser;
      if (!fbUser) {
        setUser(null);
        return;
      }
      const snap = await getDoc(doc(firebaseDb, 'users', fbUser.uid));
      if (snap.exists()) {
        setUser(snap.data() as UserProfile);
      }
      return;
    }

    const token = getAuthToken();
    if (!token) {
      setUser(null);
      return;
    }
    try {
      const res = await api.me();
      setUser(res.user);
    } catch {
      setAuthToken(null);
      setUser(null);
    }
  }, []);

  useEffect(() => {
    if (isFirebaseConfigured && firebaseAuth && firebaseDb) {
      const unsub = onAuthStateChanged(firebaseAuth, async (fbUser) => {
        if (!fbUser) {
          setUser(null);
          setLoading(false);
          return;
        }
        try {
          const snap = await getDoc(doc(firebaseDb!, 'users', fbUser.uid));
          if (snap.exists()) {
            const profile = snap.data() as UserProfile;
            if (profile.accountStatus !== 'active') {
              await firebaseSignOut(firebaseAuth!);
              setUser(null);
            } else {
              setUser(profile);
            }
          }
        } finally {
          setLoading(false);
        }
      });
      return () => unsub();
    }

    // Local SQLite + JWT session restoration
    (async () => {
      await refreshUser();
      setLoading(false);
    })();
  }, [refreshUser]);

  const login = async (email: string, password: string): Promise<UserProfile> => {
    if (isFirebaseConfigured && firebaseAuth && firebaseDb) {
      const cred = await signInWithEmailAndPassword(firebaseAuth, email.trim().toLowerCase(), password);
      const snap = await getDoc(doc(firebaseDb, 'users', cred.user.uid));
      if (!snap.exists()) {
        throw new Error('Data profil pengguna tidak ditemukan di Firestore.');
      }
      const profile = snap.data() as UserProfile;
      if (profile.accountStatus !== 'active') {
        await firebaseSignOut(firebaseAuth);
        throw new Error('Akun Anda berstatus Tidak Aktif. Hubungi Administrator PGPAUD.');
      }
      setUser(profile);
      return profile;
    }

    const res = await api.login({ email, password });
    setAuthToken(res.token);
    setUser(res.user);
    return res.user;
  };

  const register = async (payload: {
    fullName: string;
    userStatus: UserStatus;
    email: string;
    password: string;
    institution: string;
    noInstitution: boolean;
  }): Promise<UserProfile> => {
    if (isFirebaseConfigured && firebaseAuth && firebaseDb) {
      const cred = await createUserWithEmailAndPassword(
        firebaseAuth,
        payload.email.trim().toLowerCase(),
        payload.password
      );
      const profile: UserProfile = {
        id: cred.user.uid,
        fullName: payload.fullName.trim(),
        email: payload.email.trim().toLowerCase(),
        userStatus: payload.userStatus,
        role: 'user',
        institution: payload.noInstitution ? 'Tidak Ada Instansi' : payload.institution.trim(),
        accountStatus: 'active',
        photoUrl: null,
        createdAt: new Date().toISOString(),
      };
      await setDoc(doc(firebaseDb, 'users', cred.user.uid), profile);
      setUser(profile);
      return profile;
    }

    const res = await api.register(payload);
    setAuthToken(res.token);
    setUser(res.user);
    return res.user;
  };

  const logout = async (): Promise<void> => {
    if (isFirebaseConfigured && firebaseAuth) {
      await firebaseSignOut(firebaseAuth);
    }
    setAuthToken(null);
    setUser(null);
  };

  const requestPasswordReset = async (email: string) => {
    if (isFirebaseConfigured && firebaseAuth) {
      await sendPasswordResetEmail(firebaseAuth, email.trim().toLowerCase());
      return { message: 'Tautan reset password telah dikirim ke alamat email Anda.' };
    }
    return api.forgotPassword(email);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        authProvider,
        login,
        register,
        logout,
        refreshUser,
        setUserProfile: setUser,
        requestPasswordReset,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
