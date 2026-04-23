# Tailwind CSS Integration Guide

## Setup Complete ✅

Your frontend has been successfully integrated with **Tailwind CSS 3.4.1**. All styling is now handled exclusively through Tailwind utilities and custom components.

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## Project Structure

```
frontend/
├── tailwind.config.js      # Tailwind configuration with custom theme
├── postcss.config.js       # PostCSS configuration for Tailwind
├── src/
│   ├── index.css          # Tailwind directives + custom utilities
│   ├── App.css            # App-specific Tailwind components
│   ├── App.jsx
│   └── components/
└── package.json           # Includes Tailwind & PostCSS dependencies
```

## Custom Theme

### Colors
```javascript
// Primary Colors
--primary: #06b6d4 (cyan-500)
--primary-hover: #0891b2 (cyan-600)
--accent-green: #22d3ee (cyan-400)
--accent-red: #f43f5e (rose-500)

// Background
--bg-dark: #0a111a (dark-900)
--bg-card: rgba(26, 35, 50, 0.7)
--glass: rgba(10, 17, 26, 0.8)
```

### Available Classes

#### Buttons
```jsx
<button className="btn-primary">Primary Button</button>
<button className="btn-secondary">Secondary Button</button>
```

#### Cards
```jsx
<div className="card">Card content</div>
```

#### Forms
```jsx
<input type="text" placeholder="Search..." />
<textarea className="rounded-lg"></textarea>
<select>Options</select>
```

#### Text Colors
```jsx
<p className="text-green">Bullish</p>
<p className="text-red">Bearish</p>
<p className="text-primary">Primary text</p>
<p className="text-secondary">Secondary text</p>
```

#### Utilities
```jsx
<div className="bg-glass">Glass effect</div>
<div className="border-cyan">Cyan border</div>
<div className="scrollbar-thin">Custom scrollbar</div>
```

## Tailwind Class Examples

### Layout
```jsx
// Flexbox
<div className="flex items-center justify-between gap-4">

// Grid
<div className="grid grid-cols-3 gap-4">

// Responsive
<div className="w-full md:w-1/2 lg:w-1/3">
```

### Spacing
```jsx
// Padding
<div className="p-4 md:p-6 lg:p-8">

// Margin
<div className="mt-4 mb-8">

// Gap
<div className="flex gap-2">
```

### Sizing
```jsx
// Width & Height
<div className="w-32 h-32">

// Full width/height
<div className="w-full h-screen">
```

### Effects
```jsx
// Shadows
<div className="shadow-lg">

// Rounded
<div className="rounded-lg rounded-full">

// Opacity
<div className="opacity-50">

// Transitions
<div className="transition-all duration-300">
```

### Responsive Design
```jsx
// Mobile-first
<div className="text-sm md:text-base lg:text-lg">

// Hide/Show
<div className="hidden md:block">
```

## Custom CSS in index.css

### Component Classes
```css
@layer components {
  .btn-primary { ... }
  .card { ... }
  .table { ... }
}
```

### Utility Classes
```css
@layer utilities {
  .animate-fade { ... }
  .scrollbar-thin { ... }
  .bg-glass { ... }
}
```

## Building for Production

```bash
# Production build with optimized CSS
npm run build

# Preview production build
npm run preview
```

Tailwind CSS will automatically purge unused styles in production, resulting in a minimal CSS bundle.

## Linting

```bash
npm run lint
```

## Tips & Best Practices

1. **Use Tailwind first** - Avoid writing custom CSS. Tailwind classes handle most cases.
2. **Responsive design** - Always think mobile-first: `sm:`, `md:`, `lg:`, `xl:`, `2xl:`
3. **Dark mode ready** - Extend theme in `tailwind.config.js` if needed
4. **Component reuse** - Create reusable components with Tailwind classes
5. **Custom colors** - All brand colors are in `tailwind.config.js`
6. **Performance** - Build optimizes CSS size automatically

## Extending Tailwind

To add custom utilities or modify the theme, edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: { ... },
    spacing: { ... },
    fontSize: { ... },
  },
  plugins: [],
}
```

## Resources

- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Tailwind UI Components](https://tailwindui.com/)
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss) - VS Code Extension

---

**All styling is now strictly Tailwind CSS. No additional CSS frameworks needed!** ✨
