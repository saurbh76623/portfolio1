// Theme configuration with multiple color schemes
export const themes = {
  purple: {
    primary: '#667eea',
    secondary: '#764ba2',
    accent: '#f093fb',
    light: '#f5f7fa',
    dark: '#2d3748',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    name: 'Purple Dream'
  },
  ocean: {
    primary: '#2196F3',
    secondary: '#00BCD4',
    accent: '#4DD0E1',
    light: '#E1F5FE',
    dark: '#01579B',
    background: 'linear-gradient(135deg, #2196F3 0%, #00BCD4 100%)',
    name: 'Ocean Blue'
  },
  sunset: {
    primary: '#FF6B6B',
    secondary: '#FFA94D',
    accent: '#FFD93D',
    light: '#FFF5E1',
    dark: '#C92A2A',
    background: 'linear-gradient(135deg, #FF6B6B 0%, #FFA94D 100%)',
    name: 'Sunset'
  },
  forest: {
    primary: '#10B981',
    secondary: '#34D399',
    accent: '#6EE7B7',
    light: '#ECFDF5',
    dark: '#065F46',
    background: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)',
    name: 'Forest Green'
  },
  midnight: {
    primary: '#6366F1',
    secondary: '#8B5CF6',
    accent: '#A78BFA',
    light: '#F0F4FF',
    dark: '#312E81',
    background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
    name: 'Midnight'
  },
  coral: {
    primary: '#FF5757',
    secondary: '#FF8A65',
    accent: '#FFAB91',
    light: '#FFE0D5',
    dark: '#B71C1C',
    background: 'linear-gradient(135deg, #FF5757 0%, #FF8A65 100%)',
    name: 'Coral Reef'
  },
  vibrant: {
    primary: '#9C27B0',
    secondary: '#E91E63',
    accent: '#FF4081',
    light: '#F3E5F5',
    dark: '#4A148C',
    background: 'linear-gradient(135deg, #9C27B0 0%, #E91E63 100%)',
    name: 'Vibrant Pink'
  },
  teal: {
    primary: '#00897B',
    secondary: '#26A69A',
    accent: '#4DB6AC',
    light: '#E0F2F1',
    dark: '#004D40',
    background: 'linear-gradient(135deg, #00897B 0%, #26A69A 100%)',
    name: 'Teal Wave'
  },
  gold: {
    primary: '#F57F17',
    secondary: '#FFC107',
    accent: '#FFD54F',
    light: '#FFFDE7',
    dark: '#F57F17',
    background: 'linear-gradient(135deg, #F57F17 0%, #FFC107 100%)',
    name: 'Golden Sun'
  }
};

export const getTheme = (themeName) => {
  return themes[themeName] || themes.purple;
};

export const getThemeNames = () => {
  return Object.keys(themes);
};
