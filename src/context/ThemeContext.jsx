import React, { createContext, useState, useContext } from "react";

const themes = {
  light: {
    background: "#fff",      // page and card bg
    navbar: "#fff",          // navbar bg
    text: "#028273",         // text color
    accent: "#028273",       // card hover bg
  },
  dark: {
    background: "#000",      // page bg
    navbar: "#028273",       // navbar bg
    text: "#fff",            // text color
    accent: "#fff",          // card hover bg
  },
};

const ThemeContext = createContext({
  theme: themes.light,
  toggleTheme: () => {},
});

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => setIsDark(prev => !prev);

  return (
    <ThemeContext.Provider value={{ theme: isDark ? themes.dark : themes.light, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
