import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Theme = "light" | "dark";

/** Same key as the inline script in index.html, which runs before first paint. */
const STORAGE_KEY = "theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

interface ThemeContextType {
  /** The look on screen now. */
  theme: Theme;
  /** Shows the other look, and remembers it unless it matches the device. */
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function deviceTheme(): Theme {
  return window.matchMedia?.(DARK_QUERY).matches ? "dark" : "light";
}

/** Storage can throw when a browser blocks it. The site then follows the device. */
function storedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function storeTheme(theme: Theme | null) {
  try {
    if (theme) localStorage.setItem(STORAGE_KEY, theme);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // The choice still holds for this visit.
  }
}

/**
 * Light and dark. The visitor's device setting decides, and the switch in the
 * header overrides it. Switching back to what the device asks for clears the
 * saved choice, so the site follows the device again.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [device, setDevice] = useState<Theme>(deviceTheme);
  const [choice, setChoice] = useState<Theme | null>(storedTheme);
  const theme = choice ?? device;

  useEffect(() => {
    const query = window.matchMedia?.(DARK_QUERY);
    if (!query) return;
    const sync = () => setDevice(query.matches ? "dark" : "light");
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const saved = next === device ? null : next;
    setChoice(saved);
    storeTheme(saved);
  }, [theme, device]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
