// Background patterns configuration
export const backgrounds = {
  solid: {
    name: 'Solid',
    getBackground: (theme) => theme.light,
    getCss: (theme) => ''
  },
  gradient: {
    name: 'Gradient',
    getBackground: (theme) => theme.background,
    getCss: (theme) => ''
  },
  diagonal: {
    name: 'Diagonal',
    getBackground: (theme) => `linear-gradient(45deg, ${theme.light} 0%, ${theme.primary} 100%)`,
    getCss: (theme) => ''
  },
  wave: {
    name: 'Wave',
    getBackground: (theme) => `linear-gradient(180deg, ${theme.light} 0%, ${theme.secondary} 50%, ${theme.light} 100%)`,
    getCss: (theme) => `background-size: 100% 200%; animation: wave-animation 10s ease infinite;`
  },
  mesh: {
    name: 'Mesh',
    getBackground: (theme) => `
      linear-gradient(135deg, ${theme.light} 0%, ${theme.accent} 25%, ${theme.light} 50%, ${theme.primary} 75%, ${theme.light} 100%)
    `,
    getCss: (theme) => `background-size: 400% 400%; animation: mesh-animation 15s ease infinite;`
  },
  dots: {
    name: 'Dots',
    // eslint-disable-next-line no-undef
    getBackground: (theme) => `
      radial-gradient(circle, ${theme.primary} 20%, transparent 20%),
      radial-gradient(circle, ${theme.secondary} 20%, transparent 20%)
    `,
    getCss: (theme) => `background-size: 50px 50px; background-position: 0 0, 25px 25px; background-color: ${theme.light};`
  },
  stripes: {
    name: 'Stripes',
    getBackground: (theme) => `
      repeating-linear-gradient(45deg, ${theme.light}, ${theme.light} 10px, ${theme.primary} 10px, ${theme.primary} 20px)
    `,
    getCss: (theme) => ''
  },
  bubbles: {
    name: 'Bubbles',
    // eslint-disable-next-line no-undef
    getBackground: (theme) => `
      radial-gradient(circle at 20% 50%, ${theme.primary} 0%, transparent 50%),
      radial-gradient(circle at 80% 80%, ${theme.secondary} 0%, transparent 50%),
      radial-gradient(circle at 40% 20%, ${theme.accent} 0%, transparent 50%)
    `,
    getCss: (theme) => `background-color: ${theme.light}; background-size: 200% 200%; animation: bubbles-animation 20s ease infinite;`
  },
  night: {
    name: 'Starry Night',
    getBackground: (theme) => `
      radial-gradient(2px 2px at 20px 30px, ${theme.accent}, rgba(255, 255, 255, 0.8)),
      radial-gradient(2px 2px at 60px 70px, white, rgba(255, 255, 255, 0.3)),
      radial-gradient(1px 1px at 50px 50px, white, rgba(255, 255, 255, 0.2)),
      radial-gradient(1px 1px at 130px 80px, white, rgba(255, 255, 255, 0.2)),
      radial-gradient(2px 2px at 90px 10px, ${theme.accent}, rgba(255, 255, 255, 0.5))
    `,
    getCss: (theme) => `background-repeat: repeat; background-size: 200px 200px; background-color: #0a0e27; animation: twinkle 4s ease-in-out infinite;`
  }
};

export const getBackgroundNames = () => {
  return Object.keys(backgrounds);
};

export const getBackground = (backgroundName) => {
  return backgrounds[backgroundName] || backgrounds.gradient;
};
