import { createContext, useCallback, useContext, useEffect, useState } from "react";

// The initial class on <html> is set by the inline script in index.html before
// React loads (no flash of the wrong theme); this provider keeps it in sync.
const STORAGE_KEY = "theme";
const ThemeContext = createContext({ theme: "dark", toggleTheme: () => {} });

const readTheme = () =>
  typeof document !== "undefined" && !document.documentElement.classList.contains("dark")
    ? "light"
    : "dark";

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* storage blocked (private mode): theme still works for this visit */
    }
  }, [theme]);

  const toggleTheme = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => useContext(ThemeContext);
