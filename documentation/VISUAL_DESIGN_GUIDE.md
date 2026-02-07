# Visual Design Guide

## Overview
This guide defines the visual identity and branding guidelines for Xenocipher.com, ensuring consistent brand representation across all touchpoints.

---

## 🎨 Brand Identity

### Brand Personality

**Technology-Driven**
- Modern, cutting-edge aesthetic
- Clean, professional presentation
- Innovation-focused visual language

**Trustworthy & Professional**
- Reliable, enterprise-grade feel
- Attention to detail
- Premium quality execution

**Forward-Thinking**
- Future-oriented design
- Dynamic, energetic elements
- Progressive visual approach

---

## 🏷️ Logo Usage

### Logo Variations

**Primary Logo**
- Full color logo with text
- Use on white or light backgrounds
- Minimum width: 150px (digital), 1 inch (print)

**Logo Placement:**
- **Navbar**: Top-left, 220px width
- **Footer**: Centered or left-aligned, 180px width
- **Documents**: Top-left corner

**Clear Space:**
- Maintain minimum clear space equal to the height of "X" in Xenocipher
- No other elements within this space

**Don'ts:**
- ❌ Don't stretch or distort
- ❌ Don't change colors
- ❌ Don't rotate
- ❌ Don't add effects (shadows, glows)
- ❌ Don't place on busy backgrounds without proper contrast

---

## 🎨 Color Usage

### Primary Color Applications

**Navy Blue (#0a1e3d)**
- **Use for**: Headers, footers, primary sections
- **Pairs well with**: White, Light Gray
- **Contrast**: High contrast with white text

**Electric Blue (#007aff)**
- **Use for**: CTAs, links, highlights, active states
- **Pairs well with**: White, Navy Blue
- **Contrast**: Excellent on white backgrounds

**Vibrant Orange (#ff6b35)**
- **Use for**: Secondary CTAs, important highlights, icons
- **Pairs well with**: Navy Blue, White
- **Contrast**: Use sparingly for maximum impact

### Color Combinations

**Recommended Palettes:**

**Palette 1: Professional**
```
Background: #ffffff (White)
Primary: #0a1e3d (Navy Blue)
Accent: #007aff (Electric Blue)
```

**Palette 2: Energetic**
```
Background: #f5f5f5 (Light Gray)
Primary: #007aff (Electric Blue)
Accent: #ff6b35 (Vibrant Orange)
```

**Palette 3: Dark Mode**
```
Background: #0a1e3d (Navy Blue)
Primary: #ffffff (White)
Accent: #007aff (Electric Blue)
```

---

## 📸 Imagery Guidelines

### Photography Style

**Characteristics:**
- High-quality, professional images
- Technology-focused subjects
- Clean, modern compositions
- Good lighting and clarity

**Subject Matter:**
- Industrial equipment and IoT devices
- Technology professionals at work
- Modern office environments
- Abstract tech patterns and circuits
- Data visualization and dashboards

**Avoid:**
- Generic stock photos
- Overly staged or artificial scenes
- Low-resolution images
- Cluttered or busy compositions

### Image Treatment

**Overlays:**
```css
/* Dark overlay for text readability */
.image-overlay {
  background: linear-gradient(
    rgba(10, 30, 61, 0.7),
    rgba(10, 30, 61, 0.5)
  );
}
```

**Filters:**
- Slight desaturation for consistency
- Subtle blue tint to match brand
- Maintain natural skin tones

### Image Specifications

**Hero Images:**
- Dimensions: 1920x1080px minimum
- Format: WebP with JPG fallback
- File size: < 200KB optimized

**Thumbnails:**
- Dimensions: 400x300px
- Format: WebP with JPG fallback
- File size: < 50KB

**Icons/Graphics:**
- Format: SVG preferred, PNG fallback
- Transparent backgrounds
- Consistent style across all icons

---

## 🔤 Typography in Design

### Heading Styles

**Hero Headlines**
```
Font: Marcellus
Size: 56-72px
Weight: 400
Color: Navy Blue or White
Line Height: 1.2
```

**Section Headings**
```
Font: Marcellus
Size: 36-48px
Weight: 400
Color: Navy Blue
Line Height: 1.3
```

**Component Titles**
```
Font: Space Grotesk
Size: 24-28px
Weight: 700
Color: Dark Gray
Line Height: 1.4
```

### Text Hierarchy

**Priority Levels:**

**Level 1 (Highest)**
- Hero headlines
- Page titles
- Key CTAs

**Level 2**
- Section headings
- Important subheadings
- Primary navigation

**Level 3**
- Body text
- Descriptions
- Secondary navigation

**Level 4 (Lowest)**
- Captions
- Footnotes
- Meta information

---

## 🎯 Icon System

### Icon Style

**Characteristics:**
- Line-based, not filled
- Consistent stroke width (2px)
- Rounded corners
- Simple, recognizable shapes

**Sizes:**
- Small: 16x16px (inline icons)
- Medium: 24x24px (buttons, lists)
- Large: 48x48px (feature highlights)
- Extra Large: 64x64px (hero sections)

### Icon Colors

**Default:**
- Navy Blue (#0a1e3d) for primary icons
- Medium Gray (#666666) for secondary icons

**Interactive:**
- Electric Blue (#007aff) on hover
- Vibrant Orange (#ff6b35) for active states

### Icon Usage

**Do:**
- ✅ Use icons to support text
- ✅ Maintain consistent style
- ✅ Provide adequate spacing
- ✅ Use meaningful icons

**Don't:**
- ❌ Use icons without labels (except universally recognized)
- ❌ Mix different icon styles
- ❌ Use decorative icons excessively
- ❌ Rely solely on color to convey meaning

---

## 🎨 Graphic Elements

### Patterns & Textures

**Tech Patterns:**
- Circuit board patterns
- Hexagonal grids
- Dot matrices
- Line patterns

**Usage:**
- Subtle background elements
- Section dividers
- Decorative accents
- Never overpower content

**Opacity:**
- Background patterns: 5-10% opacity
- Decorative elements: 20-30% opacity

### Shapes & Forms

**Geometric Shapes:**
- Circles for icons and avatars
- Rounded rectangles for cards (8px radius)
- Hexagons for tech-themed elements
- Lines for dividers and accents

**Gradients:**
```css
/* Subtle gradient overlay */
background: linear-gradient(
  135deg,
  rgba(0, 122, 255, 0.1) 0%,
  rgba(255, 107, 53, 0.1) 100%
);
```

---

## 📐 Layout Principles

### Grid System

**12-Column Grid**
- Gutter: 30px
- Margin: 15px (mobile), 30px (desktop)
- Max width: 1320px

**Common Layouts:**

**1-Column** (Mobile)
- Full-width content
- Stacked elements

**2-Column** (Tablet)
- 6-6 split for balanced content
- 8-4 split for content + sidebar

**3-Column** (Desktop)
- 4-4-4 for feature grids
- 8-2-2 for content + dual sidebars

**4-Column** (Large Desktop)
- 3-3-3-3 for card grids
- Equal distribution

### Whitespace

**Importance:**
- Creates visual breathing room
- Improves readability
- Establishes hierarchy
- Enhances premium feel

**Application:**
- Section padding: 64-96px
- Element margins: 24-32px
- Line spacing: 1.6-1.8
- Generous padding around CTAs

---

## 🎬 Motion Design

### Animation Principles

**Purpose-Driven**
- Animations should serve a purpose
- Guide user attention
- Provide feedback
- Enhance understanding

**Natural Movement**
- Ease-in-out for most transitions
- Acceleration/deceleration feels natural
- Avoid linear timing

**Performance**
- Use transform and opacity for animations
- Avoid animating layout properties
- Keep duration under 500ms
- Respect reduced motion preferences

### Common Animations

**Fade In**
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

**Slide Up**
```css
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

**Scale In**
```css
@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
```

---

## 📱 Platform-Specific Guidelines

### Web

**Desktop (1920x1080)**
- Full-width hero sections
- Multi-column layouts
- Hover states and effects
- Detailed imagery

**Tablet (768x1024)**
- 2-column layouts
- Touch-friendly targets
- Simplified navigation
- Optimized images

**Mobile (375x667)**
- Single-column layouts
- Full-width elements
- Minimal text
- Compressed imagery

### Print

**Business Cards**
- Logo: Top-left or centered
- Colors: Full color or Navy Blue only
- Paper: Premium matte or glossy

**Letterhead**
- Logo: Top-left, 1 inch from edge
- Colors: Navy Blue and Electric Blue
- Footer: Contact information

---

## ✅ Design Review Checklist

Before finalizing any design:

**Brand Consistency**
- [ ] Logo used correctly
- [ ] Brand colors applied properly
- [ ] Typography follows guidelines
- [ ] Imagery matches style guide

**Visual Quality**
- [ ] High-resolution assets
- [ ] Proper image optimization
- [ ] Consistent icon style
- [ ] Clean, professional appearance

**User Experience**
- [ ] Clear visual hierarchy
- [ ] Adequate whitespace
- [ ] Readable typography
- [ ] Intuitive navigation

**Technical**
- [ ] Responsive design
- [ ] Accessibility standards met
- [ ] Performance optimized
- [ ] Cross-browser compatible

---

## 📚 Asset Library

### File Organization

```
/assets
  /logo
    - xenocipher-logo.png
    - xenocipher-logo.svg
    - xenocipher-logo-white.png
  /images
    /hero
    /products
    /team
    /backgrounds
  /icons
    - custom-icons.svg
  /fonts
    - SpaceGrotesk-Regular.woff2
    - Marcellus-Regular.woff2
```

### Naming Conventions

**Images:**
- `hero-homepage.jpg`
- `product-iot-device.jpg`
- `team-member-john-doe.jpg`

**Icons:**
- `icon-service-ai.svg`
- `icon-industry-manufacturing.svg`

**Logos:**
- `xenocipher-logo-primary.svg`
- `xenocipher-logo-white.svg`

---

## 🔄 Maintenance & Updates

### Regular Reviews

**Quarterly:**
- Review brand consistency across site
- Update outdated imagery
- Refresh seasonal content

**Annually:**
- Comprehensive brand audit
- Update design trends
- Refresh color palette if needed

### Version Control

- Maintain design system version
- Document all changes
- Communicate updates to team

---

## 📞 Contact

For questions about brand guidelines or design assets:
- **Design Team**: design@xenocipher.com
- **Marketing**: marketing@xenocipher.com

---

*Last Updated: February 2026*
*Version: 1.0*
