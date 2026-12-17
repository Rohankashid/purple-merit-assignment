"use client";

import React, { createContext, useContext, useState } from "react";

export type AccentTheme = "purple" | "charcoal" | "orange" | "red";
export type FontChoice = "Geist" | "Figtree" | "DM Sans" | "Urbanist";

export interface CreatorProfile {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  phone: string;
  avatarUrl: string | null;
  accent: AccentTheme;
  font: FontChoice;
  isFirstTimeUser: boolean;
}

interface AppStateContextValue {
  profile: CreatorProfile;
  updateProfile: (patch: Partial<CreatorProfile>) => void;
}

const DEFAULT_PROFILE: CreatorProfile = {
  firstName: "Aanya",
  lastName: "Kapoor",
  username: "aanya",
  email: "aanya@example.com",
  phone: "+91 98765 43210",
  avatarUrl: null,
  accent: "purple",
  font: "Geist",
  isFirstTimeUser: false,
};

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<CreatorProfile>(DEFAULT_PROFILE);

  const updateProfile = (patch: Partial<CreatorProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  };

  return (
    <AppStateContext.Provider value={{ profile, updateProfile }}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error("useAppState must be used within AppStateProvider");
  }
  return ctx;
}
