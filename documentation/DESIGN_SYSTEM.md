# Design System Documentation

## Overview
This document defines the design system for Xenocipher.com, including colors, typography, spacing, and component patterns. This ensures consistency across the entire application.

---

## 🎨 Color Palette

### Primary Colors

**Navy Blue** - Primary Brand Color
- **Usage**: Headers, primary buttons, key sections
- **Hex**: `#0a1e3d`
- **RGB**: `rgb(10, 30, 61)`

**Electric Blue** - Accent Color
- **Usage**: Links, hover states, highlights, CTAs
- **Hex**: `#007aff`
- **RGB**: `rgb(0, 122, 255)`

**Vibrant Orange** - Secondary Accent
- **Usage**: Important CTAs, highlights, icons
- **Hex**: `#ff6b35`
- **RGB**: `rgb(255, 107, 53)`

### Neutral Colors

**White**
- **Hex**: `#ffffff`
- **Usage**: Backgrounds, text on dark backgrounds

**Light Gray**
- **Hex**: `#f5f5f5`
- **Usage**: Section backgrounds, subtle dividers

**Medium Gray**
- **Hex**: `#666666`
- **Usage**: Secondary text, descriptions

**Dark Gray**
- **Hex**: `#333333`
- **Usage**: Body text, headings

**Black**
- **Hex**: `#000000`
- **Usage**: Strong emphasis, high contrast text

### Usage Guidelines

```css
/* Primary Actions */
.btn-primary {
  background: #007aff; /* Electric Blue */
  color: #ffffff;
}

/* Secondary Actions */
.btn-secondary {
  background: #ff6b35; /* Vibrant Orange */
  color: #ffffff;
}

/* Text on Dark Backgrounds */
.dark-section {
  background: #0a1e3d; /* Navy Blue */
  color: #ffffff;
}
```

---

## ✍️ Typography

### Font Families

**Primary Font: Space Grotesk**
- **Type**: Sans-serif
- **Usage**: Body text, UI elements, buttons, navigation
- **Weights**: 300 (Light), 400 (Regular), 500 (Medium), 700 (Bold)
- **Variable**: `--techguru-font`

```css
font-family: var(--techguru-font); /* "Space Grotesk", sans-serif */
```

**Secondary Font: Marcellus**
- **Type**: Serif
- **Usage**: Headings, hero text, decorative elements
- **Weights**: 400 (Regular)
- **Variable**: `--techguru-font-two`

```css
font-family: var(--techguru-font-two); /* "Marcellus", serif */
```

### Type Scale

**Headings**
```css
h1 {
  font-size: 48px;
  font-family: var(--techguru-font-two);
  font-weight: 400;
  line-height: 1.2;
}

h2 {
  font-size: 36px;
  font-family: var(--techguru-font-two);
  font-weight: 400;
  line-height: 1.3;
}

h3 {
  font-size: 28px;
  font-family: var(--techguru-font);
  font-weight: 700;
  line-height: 1.4;
}

h4 {
  font-size: 24px;
  font-family: var(--techguru-font);
  font-weight: 700;
  line-height: 1.4;
}

h5 {
  font-size: 20px;
  font-family: var(--techguru-font);
  font-weight: 600;
  line-height: 1.5;
}

h6 {
  font-size: 16px;
  font-family: var(--techguru-font);
  font-weight: 600;
  line-height: 1.5;
}
```

**Body Text**
```css
body {
  font-size: 16px;
  font-family: var(--techguru-font);
  font-weight: 400;
  line-height: 1.6;
  color: #333333;
}

.lead-text {
  font-size: 18px;
  line-height: 1.7;
}

.small-text {
  font-size: 14px;
  line-height: 1.5;
}
```

---

## 📏 Spacing System

### Base Unit: 8px

All spacing follows an 8px grid system for consistency.

**Spacing Scale**
```css
--spacing-xs: 8px;   /* 1 unit */
--spacing-sm: 16px;  /* 2 units */
--spacing-md: 24px;  /* 3 units */
--spacing-lg: 32px;  /* 4 units */
--spacing-xl: 48px;  /* 6 units */
--spacing-2xl: 64px; /* 8 units */
--spacing-3xl: 96px; /* 12 units */
```

**Usage Examples**
```css
/* Section Padding */
.section {
  padding: var(--spacing-2xl) 0; /* 64px top/bottom */
}

/* Card Spacing */
.card {
  padding: var(--spacing-lg); /* 32px */
  margin-bottom: var(--spacing-md); /* 24px */
}

/* Element Margins */
h2 {
  margin-bottom: var(--spacing-md); /* 24px */
}

p {
  margin-bottom: var(--spacing-sm); /* 16px */
}
```

---

## 🎯 Component Patterns

### Buttons

**Primary Button**
```css
.btn-primary {
  background: #007aff;
  color: #ffffff;
  padding: 12px 32px;
  border-radius: 4px;
  font-family: var(--techguru-font);
  font-weight: 600;
  font-size: 16px;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  background: #0056b3;
  transform: translateY(-2px);
}
```

**Secondary Button**
```css
.btn-secondary {
  background: #ff6b35;
  color: #ffffff;
  padding: 12px 32px;
  border-radius: 4px;
}
```

**Outline Button**
```css
.btn-outline {
  background: transparent;
  color: #007aff;
  border: 2px solid #007aff;
  padding: 10px 30px;
  border-radius: 4px;
}
```

### Cards

**Standard Card**
```css
.card {
  background: #ffffff;
  border-radius: 8px;
  padding: 32px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}
```

### Forms

**Input Fields**
```css
.form-input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #cccccc;
  border-radius: 4px;
  font-family: var(--techguru-font);
  font-size: 16px;
  transition: border-color 0.3s ease;
}

.form-input:focus {
  border-color: #007aff;
  outline: none;
  box-shadow: 0 0 0 3px rgba(0, 122, 255, 0.1);
}
```

---

## 🌐 Responsive Breakpoints

```css
/* Mobile First Approach */

/* Extra Small Devices (phones, less than 576px) */
/* Default styles */

/* Small Devices (landscape phones, 576px and up) */
@media (min-width: 576px) {
  /* Styles */
}

/* Medium Devices (tablets, 768px and up) */
@media (min-width: 768px) {
  /* Styles */
}

/* Large Devices (desktops, 992px and up) */
@media (min-width: 992px) {
  /* Styles */
}

/* Extra Large Devices (large desktops, 1200px and up) */
@media (min-width: 1200px) {
  /* Styles */
}

/* XXL Devices (larger desktops, 1400px and up) */
@media (min-width: 1400px) {
  /* Styles */
}
```

---

## 🎭 Animations & Transitions

### Standard Transitions

```css
/* Smooth transitions for interactive elements */
.transition-standard {
  transition: all 0.3s ease;
}

.transition-fast {
  transition: all 0.15s ease;
}

.transition-slow {
  transition: all 0.5s ease;
}
```

### Hover Effects

```css
/* Lift effect */
.hover-lift:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

/* Scale effect */
.hover-scale:hover {
  transform: scale(1.05);
}

/* Glow effect */
.hover-glow:hover {
  box-shadow: 0 0 20px rgba(0, 122, 255, 0.4);
}
```

---

## 📐 Layout Grid

### Container Widths

```css
.container {
  width: 100%;
  padding-right: 15px;
  padding-left: 15px;
  margin-right: auto;
  margin-left: auto;
}

/* Responsive container max-widths */
@media (min-width: 576px) {
  .container { max-width: 540px; }
}

@media (min-width: 768px) {
  .container { max-width: 720px; }
}

@media (min-width: 992px) {
  .container { max-width: 960px; }
}

@media (min-width: 1200px) {
  .container { max-width: 1140px; }
}

@media (min-width: 1400px) {
  .container { max-width: 1320px; }
}
```

---

## 🔤 Iconography

### Icon Library
- **FontAwesome** - Primary icon library
- **Custom Icons** - Brand-specific icons in `/assets/images/icon/`

### Icon Sizes
```css
.icon-sm { font-size: 16px; }
.icon-md { font-size: 24px; }
.icon-lg { font-size: 32px; }
.icon-xl { font-size: 48px; }
```

---

## 🎨 Design Principles

### 1. Consistency
- Use the defined color palette consistently
- Maintain spacing rhythm using the 8px grid
- Apply typography scale uniformly

### 2. Clarity
- Ensure sufficient color contrast (WCAG AA minimum)
- Use clear, readable typography
- Provide visual hierarchy with size and weight

### 3. Responsiveness
- Mobile-first approach
- Fluid typography and spacing
- Touch-friendly interactive elements (min 44x44px)

### 4. Performance
- Optimize images and assets
- Use CSS transitions sparingly
- Minimize animation complexity

---

## 📚 Resources

- **Google Fonts**: [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), [Marcellus](https://fonts.google.com/specimen/Marcellus)
- **Icons**: [FontAwesome](https://fontawesome.com/)
- **Color Contrast Checker**: [WebAIM](https://webaim.org/resources/contrastchecker/)

---

## 🔄 Maintenance

This design system should be reviewed and updated:
- When adding new components
- When brand guidelines change
- Quarterly for consistency audits
- Before major feature releases
