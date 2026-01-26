import React, { createContext, useState, useContext, useEffect } from 'react';
import { themes } from '../config/themes';
import { backgrounds } from '../config/backgrounds';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState(() => {
    const saved = localStorage.getItem('selectedTheme');
    return saved || 'ocean';
  });

  const [currentBackground, setCurrentBackground] = useState(() => {
    const saved = localStorage.getItem('selectedBackground');
    return saved || 'gradient';
  });

  const theme = themes[currentTheme];
  const background = backgrounds[currentBackground];

  useEffect(() => {
    localStorage.setItem('selectedTheme', currentTheme);
    localStorage.setItem('selectedBackground', currentBackground);
    
    // Apply CSS variables for dynamic theming
    document.documentElement.style.setProperty('--primary-color', theme.primary);
    document.documentElement.style.setProperty('--secondary-color', theme.secondary);
    document.documentElement.style.setProperty('--accent-color', theme.accent);
    document.documentElement.style.setProperty('--light-color', theme.light);
    document.documentElement.style.setProperty('--dark-color', theme.dark);
    document.documentElement.style.setProperty('--background-gradient', theme.background);
    
    // Apply background
    const bgValue = background.getBackground(theme);
    const bgCss = background.getCss(theme);
    document.documentElement.style.setProperty('--dynamic-background', bgValue);
    document.documentElement.style.setProperty('--background-css', bgCss);
  }, [currentTheme, currentBackground, theme, background]);

  const changeTheme = (themeName) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName);
    }
  };

  const changeBackground = (backgroundName) => {
    if (backgrounds[backgroundName]) {
      setCurrentBackground(backgroundName);
    }
  };

  return (
    <ThemeContext.Provider value={{ currentTheme, theme, changeTheme, currentBackground, background, changeBackground }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
