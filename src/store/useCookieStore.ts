import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CookiePreferences {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
}

interface CookieStore {
  hasResponded: boolean;
  preferences: CookiePreferences;
  acceptAll: () => void;
  rejectAll: () => void;
  setPreferences: (prefs: Partial<Omit<CookiePreferences, "necessary">>) => void;
  resetConsent: () => void;
}

export const useCookieStore = create<CookieStore>()(
  persist(
    (set) => ({
      hasResponded: false,
      preferences: { necessary: true, analytics: false, marketing: false },

      acceptAll: () =>
        set({
          hasResponded: true,
          preferences: { necessary: true, analytics: true, marketing: true },
        }),

      rejectAll: () =>
        set({
          hasResponded: true,
          preferences: { necessary: true, analytics: false, marketing: false },
        }),

      setPreferences: (prefs) =>
        set((state) => ({
          hasResponded: true,
          preferences: { ...state.preferences, ...prefs, necessary: true },
        })),

      resetConsent: () =>
        set({
          hasResponded: false,
          preferences: { necessary: true, analytics: false, marketing: false },
        }),
    }),
    { name: "cookie-consent" }
  )
);
