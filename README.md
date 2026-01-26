# React Portfolio - Complete

A fully functional, dynamically themed React portfolio application showcasing projects, education, experience, skills, and contact information.

## ✨ Features

### 🎨 **Dynamic Theming System**
- **9 Color Themes:** Purple Dream, Ocean Blue, Sunset, Forest Green, Midnight, Coral Reef, Vibrant Pink, Teal Wave, Golden Sun
- **9 Background Patterns:** Solid, Gradient, Diagonal, Wave, Mesh, Dots, Stripes, Bubbles, Starry Night
- **Theme Switcher:** Fixed button with tabbed interface for themes and backgrounds
- **Persistent Settings:** localStorage saves user's theme and background preferences

### 📱 **Pages & Components**

#### Pages
1. **Home** - Landing page with hero section, avatar, featured projects slider
2. **About** - Bio and skill categories preview
3. **Skills** - Detailed skills page with progress bars across 5 categories
4. **Projects** - Grid display of 3 projects with technologies
5. **Education** - Timeline of educational background from NIT Karnataka
6. **Experience** - Timeline of professional experience (3 roles)
7. **Contact** - Contact form and information

#### Components
- **Navigation** - Sticky navbar with links to all pages
- **Avatar** - Circular profile image with floating animation
- **Slider** - Auto-playing project carousel with manual controls
- **ThemeSwitcher** - Theme and background selector
- **ThemeContext** - Global state management for theming

### 🎯 **Data Management**
- **Centralized Configuration** containing name, title, bio, education, experience, projects, and skills

### 🎬 **Animations**
- Avatar floating and pulsing effects
- Background patterns with animations
- Smooth slide transitions for project slider
- Fade-in and slide-up content animations

### 📱 **Responsive Design**
- Mobile-first approach with desktop optimization
- All components adapt to different screen sizes

## 🚀 **Getting Started**

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start
```

The app will open at `http://localhost:3001` (or next available port)

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
