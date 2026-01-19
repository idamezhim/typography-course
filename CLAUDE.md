# Typography Course Project - Design Guidelines

This document captures the design patterns and guidelines learned while building the 30-Day Typography Mastery course.

## Project Overview

A 30-day interactive typography course for designers featuring:
- Calendar-based navigation with progress tracking
- 30 lessons with theory, exercises, and real-world examples
- Interactive SVG mockups with annotated typography principles
- Local storage persistence for progress

## Design System (Vercel-Inspired Dark Theme)

### Color Palette

```css
:root {
    /* Backgrounds - layered depth */
    --bg-primary: #0A0A0A;      /* Main background */
    --bg-secondary: #111111;     /* Slightly elevated */
    --bg-tertiary: #171717;      /* Cards, hover states */
    --bg-elevated: #1A1A1A;      /* Active states, modals */

    /* Borders - subtle separation */
    --border: #262626;           /* Primary borders */
    --border-light: #333333;     /* Secondary borders */

    /* Text - contrast hierarchy */
    --text-primary: #EDEDED;     /* Main content */
    --text-secondary: #A1A1A1;   /* Supporting text */
    --text-tertiary: #707070;    /* Muted/disabled */

    /* Accent colors */
    --accent: #7C3AED;           /* Primary purple */
    --accent-light: #A78BFA;     /* Lighter purple */
    --accent-subtle: rgba(124, 58, 237, 0.15);

    /* Semantic colors */
    --success: #22C55E;
    --success-subtle: rgba(34, 197, 94, 0.15);
    --warning: #F59E0B;
    --error: #EF4444;
}
```

### Typography

```css
:root {
    --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    --font-mono: 'SF Mono', 'Fira Code', 'Consolas', monospace;
}

body {
    font-family: var(--font-sans);
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    /* Inter-specific OpenType features */
    font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11';
}

/* Use tabular numbers for stats/progress */
.stats { font-variant-numeric: tabular-nums; }

/* Tight letter-spacing for headings */
h1 { letter-spacing: -0.03em; }
h2 { letter-spacing: -0.02em; }

/* Responsive font sizing */
h1 { font-size: clamp(32px, 5vw, 48px); }
```

### Shadows (Layered Depth)

```css
:root {
    --shadow-sm: 0 1px 2px rgba(0,0,0,0.4);
    --shadow-md: 0 4px 12px rgba(0,0,0,0.4), 0 1px 3px rgba(0,0,0,0.3);
    --shadow-lg: 0 8px 24px rgba(0,0,0,0.5), 0 2px 8px rgba(0,0,0,0.3);
}
```

### Border Radius

```css
:root {
    --radius-sm: 6px;
    --radius-md: 10px;
    --radius-lg: 14px;
}
```

## Accessibility Requirements

### Minimum Touch Targets
All interactive elements must be at least 44px in height/width:

```css
.button, .nav-tab, .clickable {
    min-height: 44px;
    min-width: 44px;
}
```

### Reduced Motion Support
Always respect user preferences:

```css
@media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
}
```

### Color Scheme Declaration
```css
html { color-scheme: dark; }
```

## UI Patterns

### Gradient Text for Headings
```css
h1 {
    background: linear-gradient(180deg, #FFFFFF 0%, #A1A1A1 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}
```

### Subtle Badge/Pill
```css
.badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.02em;
    padding: 6px 12px;
    background: var(--accent-subtle);
    color: var(--accent-light);
    border-radius: 100px;
    border: 1px solid rgba(124, 58, 237, 0.3);
}
```

### Progress Bar
```css
.progress-track {
    height: 6px;
    background: var(--bg-tertiary);
    border-radius: 100px;
    overflow: hidden;
    border: 1px solid var(--border);
}

.progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--accent) 0%, var(--accent-light) 100%);
    border-radius: 100px;
    transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Card Hover States
```css
.card {
    background: var(--bg-secondary);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    transition: all 0.2s ease;
}

.card:hover {
    background: var(--bg-tertiary);
    border-color: var(--border-light);
    transform: translateY(-2px);
    box-shadow: var(--shadow-md);
}
```

### Smooth Cubic-Bezier Transitions
```css
transition: all 0.15s ease;                          /* Quick UI feedback */
transition: all 0.2s ease;                           /* Standard transitions */
transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1); /* Progress animations */
```

## Real-World Examples Referenced

The course uses annotated SVG mockups from these products to demonstrate typography principles:
- Medium, Stripe, Apple, GitHub, Airbnb, Notion, Linear, Vercel

## File Structure

```
typography-course/
├── index.html      # Main HTML with styles
├── course-data.js  # 30 days of content + annotations
└── app.js          # Rendering logic + SVG mockups
```

## Key Learnings

1. **Layered backgrounds** create depth without heavy shadows
2. **Three-tier text hierarchy** (primary/secondary/tertiary) is sufficient for most UIs
3. **Subtle borders** combined with background differences define boundaries
4. **Tabular numbers** prevent layout shifts in counters/stats
5. **Inter's OpenType features** improve readability (cv02, cv03, cv04, cv11)
6. **text-wrap: balance** and **text-wrap: pretty** improve headline readability
7. **Always include prefers-reduced-motion** for accessibility
8. **44px minimum touch targets** are essential for mobile
