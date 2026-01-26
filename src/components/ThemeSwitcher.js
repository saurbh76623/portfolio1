import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { themes } from '../config/themes';
import { backgrounds } from '../config/backgrounds';
import '../styles/ThemeSwitcher.css';

function ThemeSwitcher() {
  const { currentTheme, changeTheme, currentBackground, changeBackground } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('theme'); // 'theme' or 'background'

  return (
    <div className="theme-switcher">
      <button
        className="theme-toggle-btn"
        onClick={() => setIsOpen(!isOpen)}
        title="Change theme and background"
      >
        🎨
      </button>
      {isOpen && (
        <div className="theme-menu">
          <div className="menu-tabs">
            <button
              className={`tab-button ${activeTab === 'theme' ? 'active' : ''}`}
              onClick={() => setActiveTab('theme')}
            >
              🎨 Themes
            </button>
            <button
              className={`tab-button ${activeTab === 'background' ? 'active' : ''}`}
              onClick={() => setActiveTab('background')}
            >
              🌈 Backgrounds
            </button>
          </div>

          {activeTab === 'theme' && (
            <div className="menu-content">
              <p className="theme-label">Choose Theme:</p>
              <div className="theme-options">
                {Object.entries(themes).map(([key, theme]) => (
                  <button
                    key={key}
                    className={`theme-option ${currentTheme === key ? 'active' : ''}`}
                    onClick={() => {
                      changeTheme(key);
                    }}
                    title={theme.name}
                    style={{
                      background: theme.background,
                    }}
                  >
                    <span className="theme-name">{theme.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'background' && (
            <div className="menu-content">
              <p className="theme-label">Choose Background:</p>
              <div className="background-options">
                {Object.entries(backgrounds).map(([key, bg]) => (
                  <button
                    key={key}
                    className={`background-option ${currentBackground === key ? 'active' : ''}`}
                    onClick={() => {
                      changeBackground(key);
                    }}
                    title={bg.name}
                  >
                    <span className="bg-name">{bg.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default ThemeSwitcher;
