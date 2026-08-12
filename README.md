# SkyJet Airways - Modern React Application

A complete airline booking website for Indian domestic flights built with modern React and best practices.

## 🚀 Features

### ✅ **Flight Booking**
- Search flights between 30+ Indian cities
- Multiple airlines support (SkyJet, IndiGo, Air India, SpiceJet, Vistara)
- Economy and Business class options
- Real-time flight availability

### 🏨 **Hotel Booking**
- Hotels in major Indian cities
- Filter by rating and amenities

### 🚗 **Car Rental**
- Car rentals at major Indian airports
- Multiple car types available

### ✈️ **Holiday Packages**
- Curated Indian holiday packages
- Popular destinations: Goa, Kerala, Rajasthan, Kashmir

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: CSS Modules + CSS Variables
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Build Tool**: Vite
- **Code Quality**: ESLint + Prettier

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header/         # Navigation header
│   └── Footer/         # Site footer
├── pages/              # Page-level components
│   └── Home/           # Home page with all sections
├── services/           # API services
├── utils/              # Utility functions
├── styles/             # Global styles
└── assets/             # Static assets
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install Node.js** (if not already installed):
   ```bash
   # Download from https://nodejs.org/
   # Or use nvm: https://github.com/nvm-sh/nvm
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   ```
   http://localhost:3000
   ```

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run tests (when implemented)

## 🎯 Development Guidelines

### Code Style
- Use functional components with hooks
- Follow React best practices
- Use CSS Modules for component styling
- Follow ESLint rules

### Component Structure
```jsx
// ComponentName.jsx
import React from 'react'
import './ComponentName.css'

const ComponentName = () => {
  return (
    <div className="component-name">
      {/* Component JSX */}
    </div>
  )
}

export default ComponentName
```

### CSS Modules
```css
/* ComponentName.css */
.component-name {
  /* Styles */
}

.title {
  /* Specific styles */
}
```

## 🔄 Migration from Vanilla JS

This project has been migrated from a vanilla JavaScript implementation to modern React:

### What Changed
- ✅ **Modular Components**: Large files broken into reusable components
- ✅ **State Management**: React hooks instead of global variables
- ✅ **Modern JavaScript**: ES6+ features, async/await
- ✅ **Build System**: Vite for fast development
- ✅ **Code Quality**: ESLint, Prettier integration

### Benefits
- **Maintainability**: Easy to modify and extend
- **Performance**: Optimized rendering and bundling
- **Developer Experience**: Hot reload, better debugging
- **Scalability**: Easy to add new features

## 📈 Future Enhancements

- [ ] User authentication system
- [ ] Real backend API integration
- [ ] Payment processing
- [ ] Booking management
- [ ] Mobile app (React Native)
- [ ] Progressive Web App features
- [ ] Unit and integration tests

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For questions or support, please contact:
- Email: support@skyjetairways.co.in
- Phone: 1800-123-4567
