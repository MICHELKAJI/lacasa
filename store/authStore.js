"use client";

import { create } from "zustand";

const API_URL = "http://localhost:3000/api";

const useAuthStore = create((set) => ({
  user: null,
  loading: false,
  error: null,

  // Signup
  signup: async (email, password, role, name) => {
    set({ loading: true, error: null });
    try {
      const res = await fetch(`${API_URL}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role, name }),
        credentials: "include", // ⚠️ pour envoyer/recevoir le cookie
      });
      if (!res.ok) throw new Error("Erreur inscription");
      set({ loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  // Login
  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const res = await fetch(`${API_URL}/auth`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      });
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(
          errorData.message || 
          (res.status === 401 ? 'Email ou mot de passe incorrect' : 'Erreur de connexion')
        );
      }

      // Recharger la session
      await useAuthStore.getState().checkSession();
      set({ loading: false });
    } catch (err) {
      console.error('Login error:', err);
      set({ 
        error: err.message.includes('Failed to fetch') 
          ? 'Impossible de se connecter au serveur. Vérifiez votre connexion internet.' 
          : err.message,
        loading: false 
      });
    }
  },

  // Vérifier la session (user connecté ?)
  checkSession: async () => {
    try {
      const res = await fetch(`${API_URL}/auth/session`, {
        credentials: "include",
      });
      if (res.ok) {
        const data = await res.json();
        set({ user: data.user });
      } else {
        set({ user: null });
      }
    } catch {
      set({ user: null });
    }
  },

  // Logout
  logout: async () => {
    await fetch(`${API_URL}/logout`, {
      method: "POST",
      credentials: "include",
    });
    set({ user: null });
  },
}));

export default useAuthStore;
