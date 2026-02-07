# Component Library

This directory contains all reusable React components used throughout the Xenocipher.com application.

## 📚 Component Categories

### Layout Components
Core structural components that provide the application's layout framework.

- **`Layout.jsx`** - Main layout wrapper with header, footer, and persistent UI elements
- **`Navbar.jsx`** - Top navigation bar with menu and branding
- **`Footer.jsx`** - Site footer with links and company information
- **`PageHeader.jsx`** - Reusable page header/banner component

### Content Sections
Large, feature-rich sections used to compose pages.

- **`AboutTwo.jsx`**, **`AboutFour.jsx`** - About section variations
- **`ServicesTwo.jsx`**, **`ServicesOne.jsx`** - Service listing sections
- **`PortfolioTwo.jsx`** - Portfolio showcase section
- **`TestimonialTwo.jsx`** - Customer testimonials section
- **`BlogTwo.jsx`**, **`BlogOne.jsx`** - Blog listing sections
- **`ContactTwo.jsx`** - Contact form and information section
- **`EventOne.jsx`** - Events listing section
- **`ProcessTwo.jsx`**, **`ProcessOne.jsx`** - Process/workflow sections
- **`WhyChooseOne.jsx`**, **`WhyChooseThree.jsx`** - Why choose us sections
- **`CounterTwo.jsx`**, **`CounterOne.jsx`** - Animated statistics counters

### Interactive Components
Components with user interaction and dynamic behavior.

- **`MainSliderTwo.jsx`** - Hero slider/carousel
- **`SlidingTextThree.jsx`**, **`SlidingText.jsx`** - Animated text marquees
- **`NewsletterTwo.jsx`** - Newsletter subscription form
- **`Chatbot.jsx`** - AI chatbot widget
- **`AiChatWidget.jsx`** - Alternative AI chat interface

### E-Commerce Components
Components for product display and shopping functionality.

- **`ProductCard.jsx`** - Individual product card
- **`ProductSidebar.jsx`** - Product filtering sidebar
- **`PricingTwo.jsx`** - Pricing plans section

### Utility Components
Helper components for specific functionality.

- **`SEO.jsx`** - SEO meta tag management
- **`FAQ.jsx`**, **`FAQSection.jsx`** - FAQ sections
- **`TeamTwo.jsx`**, **`TeamOne.jsx`** - Team member displays
- **`ServiceLayout.jsx`** - Layout wrapper for service pages

## 🎯 Component Naming Convention

Components follow a versioning pattern (e.g., `ComponentOne`, `ComponentTwo`) to indicate:
- Design variations
- Different feature sets
- A/B testing alternatives

This allows for gradual migration and comparison between different implementations.

## 📖 Usage Guidelines

### Basic Component Usage

```jsx
import ComponentName from '../components/ComponentName';

const MyPage = () => {
  return (
    <div>
      <ComponentName />
    </div>
  );
};
```

### Component with Props

```jsx
import PageHeader from '../components/PageHeader';

const MyPage = () => {
  return (
    <div>
      <PageHeader title="My Page Title" />
    </div>
  );
};
```

### Layout Wrapper

```jsx
import Layout from '../components/Layout';

const MyPage = () => {
  return (
    <Layout>
      {/* Your page content */}
    </Layout>
  );
};
```

## 🔧 Creating New Components

When creating a new component:

1. **Choose the right location**
   - Reusable across pages? → `src/components/`
   - Page-specific? → `src/pages/`

2. **Follow the standard structure**
   ```jsx
   /**
    * ComponentName - Brief description
    * 
    * @component
    * @param {Object} props - Component props
    * @returns {JSX.Element}
    */
   import React from 'react';

   const ComponentName = (props) => {
     return (
       <div>
         {/* Component content */}
       </div>
     );
   };

   export default ComponentName;
   ```

3. **Add JSDoc comments**
   - Describe the component's purpose
   - Document all props
   - Include usage examples

4. **Update this README**
   - Add the component to the appropriate category
   - Provide a brief description

## 🎨 Styling

Components use a combination of:
- **Global CSS**: Defined in `src/styles/`
- **Module CSS**: Component-specific styles
- **Inline Styles**: For dynamic styling needs

## 🔄 Component Dependencies

Many components depend on:
- **jQuery**: For legacy theme scripts
- **Owl Carousel**: For sliders and carousels
- **WOW.js**: For scroll animations
- **Theme Helpers**: Utility functions in `src/utils/themeHelpers.js`

## 📚 Further Reading

- [Contributing Guidelines](../../documentation/CONTRIBUTING.md)
- [Architecture Overview](../../documentation/ARCHITECTURE.md)
- [Project Synopsis](../../documentation/project_synopsis.md)
