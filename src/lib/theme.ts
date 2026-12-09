export type ThemeMode = "light" | "dark";

const THEME_KEY = "theme";
const DEFAULT_THEME: ThemeMode = "light";

function isThemeMode(value: string | null): value is ThemeMode {
  return value === "light" || value === "dark";
}

export function getStoredTheme(): ThemeMode {
  const stored = window.localStorage.getItem(THEME_KEY);
  if (isThemeMode(stored)) return stored;
  window.localStorage.setItem(THEME_KEY, DEFAULT_THEME);
  return DEFAULT_THEME;
}

export function setStoredTheme(theme: ThemeMode) {
  window.localStorage.setItem(THEME_KEY, theme);
}
