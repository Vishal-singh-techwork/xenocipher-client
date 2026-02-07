# Contributing to Xenocipher.com

Thank you for your interest in contributing to the Xenocipher.com project! This document provides guidelines and best practices for developers working on this codebase.

## 📋 Table of Contents

- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Development Workflow](#development-workflow)
- [Code Style Guidelines](#code-style-guidelines)
- [Component Guidelines](#component-guidelines)
- [Routing Guidelines](#routing-guidelines)
- [Testing](#testing)
- [Commit Guidelines](#commit-guidelines)

## 🚀 Getting Started

### Prerequisites

- Node.js v16 or higher
- npm v7 or higher
- Git
- Code editor (VS Code recommended)

### Initial Setup

```bash
# Clone the repository
git clone <repository-url>
cd xenocipher.com

# Install dependencies
npm install

# Start development server
npm run dev
```

## 📁 Project Structure

```
src/
├── assets/           # Static assets (images, fonts, etc.)
├── components/       # Reusable React components
├── config/           # Configuration files (routes, constants)
├── pages/            # Page components (one per route)
├── scripts/          # JavaScript utilities and helpers
├── styles/           # CSS stylesheets
├── utils/            # Helper functions and utilities
├── App.jsx           # Main application component
└── main.jsx          # Application entry point
```

### Directory Purposes

- **components/**: Shared, reusable UI components (Navbar, Footer, Cards, etc.)
- **pages/**: Route-specific components that compose the full page view
- **config/**: Application configuration (route definitions, constants)
- **utils/**: Pure JavaScript helper functions
- **styles/**: CSS modules and global styles

## 💻 Development Workflow

### Creating a New Feature

1. **Create a new branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Follow the code style guidelines below
   - Add appropriate comments and documentation
   - Test your changes locally

3. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add new feature description"
   ```

4. **Push and create pull request**
   ```bash
   git push origin feature/your-feature-name
   ```

## 🎨 Code Style Guidelines

### JavaScript/JSX

1. **Use functional components with hooks**
   ```jsx
   // ✅ Good
   const MyComponent = () => {
     const [state, setState] = useState(null);
     return <div>{state}</div>;
   };

   // ❌ Avoid
   class MyComponent extends React.Component {
     // ...
   }
   ```

2. **Use arrow functions**
   ```jsx
   // ✅ Good
   const handleClick = () => {
     console.log('clicked');
   };

   // ❌ Avoid
   function handleClick() {
     console.log('clicked');
   }
   ```

3. **Destructure props**
   ```jsx
   // ✅ Good
   const Button = ({ text, onClick }) => (
     <button onClick={onClick}>{text}</button>
   );

   // ❌ Avoid
   const Button = (props) => (
     <button onClick={props.onClick}>{props.text}</button>
   );
   ```

### File Naming

- **Components**: PascalCase (e.g., `Navbar.jsx`, `ProductCard.jsx`)
- **Pages**: PascalCase (e.g., `Home.jsx`, `About.jsx`)
- **Utilities**: camelCase (e.g., `themeHelpers.js`, `formatDate.js`)
- **Styles**: kebab-case (e.g., `navbar.css`, `product-card.css`)

### Import Organization

Organize imports in the following order:

```jsx
// 1. React and third-party libraries
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// 2. Components
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// 3. Utilities and helpers
import { formatDate } from '../utils/dateHelpers';

// 4. Styles
import './styles.css';
```

## 🧩 Component Guidelines

### Component Structure

Every component should follow this structure:

```jsx
/**
 * Brief component description
 * 
 * @component
 * @param {Object} props - Component props
 * @param {string} props.title - The title to display
 * @returns {JSX.Element} The rendered component
 */
import React from 'react';

const ComponentName = ({ title }) => {
  // 1. Hooks
  const [state, setState] = useState(null);

  // 2. Effects
  useEffect(() => {
    // Effect logic
  }, []);

  // 3. Event handlers
  const handleClick = () => {
    // Handler logic
  };

  // 4. Render
  return (
    <div>
      <h1>{title}</h1>
    </div>
  );
};

export default ComponentName;
```

### Component Documentation

Use JSDoc comments for all components:

```jsx
/**
 * ProductCard - Displays a product with image, title, and price
 * 
 * @component
 * @example
 * <ProductCard 
 *   title="Product Name"
 *   price={99.99}
 *   image="/path/to/image.jpg"
 * />
 */
```

## 🗺️ Routing Guidelines

### Adding a New Route

1. **Create the page component** in `src/pages/`
   ```jsx
   // src/pages/NewPage.jsx
   import React from 'react';
   import SEO from '../components/SEO';
   import PageHeader from '../components/PageHeader';

   const NewPage = () => {
     return (
       <>
         <SEO title="New Page | Xenocipher" />
         <PageHeader title="New Page" />
         {/* Page content */}
       </>
     );
   };

   export default NewPage;
   ```

2. **Add the route** in `src/App.jsx`
   ```jsx
   import NewPage from './pages/NewPage';

   // In the Routes component
   <Route path="/new-page" element={<NewPage />} />
   ```

3. **Update route config** in `src/config/routeConfig.js`
   ```jsx
   export const utilityRoutes = [
     // ... existing routes
     { path: '/new-page', name: 'New Page' },
   ];
   ```

### Route Naming Conventions

- Use kebab-case for URLs: `/about-us`, `/contact-us`
- Keep URLs descriptive and SEO-friendly
- Avoid deep nesting (max 2 levels: `/category/subcategory`)

## 🧪 Testing

### Manual Testing Checklist

Before committing:

- [ ] Test on desktop (1920x1080)
- [ ] Test on tablet (768px width)
- [ ] Test on mobile (375px width)
- [ ] Check all navigation links work
- [ ] Verify no console errors
- [ ] Test with slow network (throttling)

### Build Testing

```bash
# Test production build
npm run build
npm run preview
```

## 📝 Commit Guidelines

### Commit Message Format

```
<type>: <subject>

<body (optional)>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### Examples

```bash
feat: add new product filter component
fix: resolve navigation menu mobile responsiveness
docs: update README with deployment instructions
refactor: optimize Home page component structure
```

## 🔍 Code Review Checklist

When reviewing code:

- [ ] Code follows style guidelines
- [ ] Components have proper JSDoc comments
- [ ] No console.log statements left in code
- [ ] Imports are organized correctly
- [ ] No unused variables or imports
- [ ] Responsive design works on all screen sizes
- [ ] SEO meta tags are properly set
- [ ] Performance is not negatively impacted

## 🆘 Getting Help

If you need help:

1. Check existing documentation in `/documentation`
2. Review similar components in the codebase
3. Ask questions in team communication channels

## 📄 License

By contributing, you agree that your contributions will be licensed under the same license as the project.
