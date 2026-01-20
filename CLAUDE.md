# Typography Course - Project Guidelines

## Project Overview

A 30-day interactive typography course for designers featuring:
- Calendar-based navigation with progress tracking
- 30 lessons with theory, exercises, and real-world examples
- 91 custom SVG mockups demonstrating typography principles
- LocalStorage persistence for progress

## File Structure

```
typography-course/
├── index.html      # Main HTML with all CSS styles
├── course-data.js  # 30 days of lesson content + annotations
├── app.js          # Rendering logic + SVG mockups
└── CLAUDE.md       # This file
```

---

## DO

### Design System

- **DO** use the established CSS custom properties (variables) for all colors, spacing, and typography
- **DO** maintain the Vercel-inspired dark theme palette:
  - Backgrounds: `#0A0A0A`, `#111111`, `#171717`, `#1A1A1A`
  - Text: `#EDEDED` (primary), `#A1A1A1` (secondary), `#707070` (tertiary)
  - Accent: `#7C3AED` (purple), `#A78BFA` (light purple)
- **DO** use Inter font with OpenType features: `font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11'`
- **DO** use `tabular-nums` for any numbers/stats to prevent layout shifts
- **DO** apply tight letter-spacing on headings: `-0.03em` for h1, `-0.02em` for h2

### SVG Mockups

- **DO** keep all mockups at `viewBox="0 0 400 240"` for consistency
- **DO** use brand-appropriate colors in mockups (e.g., Stripe blue `#635BFF`, Netflix red `#E50914`)
- **DO** include text elements showing the typography principle being demonstrated
- **DO** add annotation-friendly positioning (mockups work with overlay markers)
- **DO** follow the naming convention: `brand` for base, `brand-variant` for specific examples (e.g., `stripe`, `stripe-tracking`)

### Accessibility

- **DO** maintain minimum 44px touch targets for all interactive elements
- **DO** include `@media (prefers-reduced-motion: reduce)` support
- **DO** ensure all text colors pass WCAG AA contrast (4.5:1 minimum)
- **DO** use semantic HTML structure
- **DO** keep `color-scheme: dark` declaration

### Code Style

- **DO** use template literals for HTML generation in JavaScript
- **DO** keep functions focused and single-purpose
- **DO** use `const` for values that don't change, `let` for mutable state

---

## DON'T

### Design System

- **DON'T** introduce new colors outside the established palette
- **DON'T** use arbitrary pixel values - stick to the spacing/radius system
- **DON'T** mix font families - use Inter for UI, monospace only for code examples
- **DON'T** use pure white (`#FFFFFF`) for large text areas - use `#EDEDED` instead

### SVG Mockups

- **DON'T** change the viewBox dimensions from `400x240`
- **DON'T** use external images or links in SVGs - keep them self-contained
- **DON'T** create overly complex SVGs - they should be schematic/educational, not pixel-perfect replicas
- **DON'T** forget to add the mockup to the `mockups` object in `generateMockup()`
- **DON'T** use mockup names that don't match course-data.js references

### Content

- **DON'T** modify lesson content structure without updating both `course-data.js` and rendering logic in `app.js`
- **DON'T** add days beyond 30 without updating the `weeks` array
- **DON'T** remove the three required fields per example: `name`, `desc`, `mockup`, `annotations`

### Accessibility

- **DON'T** use color alone to convey meaning
- **DON'T** disable focus indicators
- **DON'T** use font sizes below 12px for readable content
- **DON'T** create animations without reduced-motion fallbacks

### Code

- **DON'T** use `var` - use `const` or `let`
- **DON'T** store sensitive data in localStorage
- **DON'T** add external dependencies - keep it vanilla HTML/CSS/JS

---

## Adding New Mockups

1. Add the mockup key and SVG to `app.js` in the `mockups` object
2. Follow the naming pattern: `'brand-variant'`
3. Use the standard viewBox: `viewBox="0 0 400 240"`
4. Include visual elements that demonstrate the typography concept
5. Reference it in `course-data.js` with matching `mockup:` value

Example:
```javascript
'newbrand-example': `
    <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="240" fill="#1A1A1A"/>
        <!-- Add mockup content here -->
    </svg>
`,
```

---

## Adding New Lessons

Each lesson in `course-data.js` requires:

```javascript
{
    day: 31,  // Sequential day number
    title: "Lesson Title",
    category: "Category Name",
    duration: "30 min",
    lesson: `<p>HTML content here</p>`,
    examples: [
        {
            name: "Brand Name",
            desc: "Description of what this example shows",
            mockup: "mockup-key",  // Must exist in app.js
            annotations: [
                { x: 50, y: 50, label: "1", text: "Annotation text" }
            ]
        }
        // 3 examples per lesson
    ],
    practice: [
        { title: "Exercise Title", desc: "Exercise description" }
        // 2 exercises per lesson
    ]
}
```

---

## Color Reference

| Purpose | Variable | Hex |
|---------|----------|-----|
| Background primary | `--bg-primary` | `#0A0A0A` |
| Background secondary | `--bg-secondary` | `#111111` |
| Background tertiary | `--bg-tertiary` | `#171717` |
| Background elevated | `--bg-elevated` | `#1A1A1A` |
| Border | `--border` | `#262626` |
| Border light | `--border-light` | `#333333` |
| Text primary | `--text-primary` | `#EDEDED` |
| Text secondary | `--text-secondary` | `#A1A1A1` |
| Text tertiary | `--text-tertiary` | `#707070` |
| Accent | `--accent` | `#7C3AED` |
| Accent light | `--accent-light` | `#A78BFA` |
| Success | `--success` | `#22C55E` |
| Warning | `--warning` | `#F59E0B` |
| Error | `--error` | `#EF4444` |

---

## Testing Checklist

Before deploying changes:

- [ ] All 30 days render without errors
- [ ] Progress tracking saves/loads correctly
- [ ] All mockups display (no fallbacks to `default`)
- [ ] Responsive on mobile (375px+)
- [ ] Dark mode looks correct
- [ ] No console errors
- [ ] Annotations position correctly on mockups

---

## GitHub Pages Deployment

Hosted at https://idamezhim.github.io/typography-course/

### Re-enabling Pages After Privacy Change

**Important:** If the repo is made private and then public again, GitHub Pages gets automatically disabled and must be manually re-enabled:

```bash
# For static sites deployed from a branch (like this project)
gh api repos/OWNER/REPO/pages -X POST --input - <<< '{"source":{"branch":"main","path":"/"}}'

# For sites using GitHub Actions deployment
gh api repos/OWNER/REPO/pages -X POST -f build_type=workflow
```

### SPA Routing on GitHub Pages

If you ever convert this to a single-page app with client-side routing (React Router, Vue Router, etc.), you'll need:

1. **basename on router** - Set to match repo name (e.g., `basename="/typography-course"`)
2. **404.html** - Create in root with redirect script:
   ```html
   <!DOCTYPE html>
   <html>
     <head>
       <script>
         sessionStorage.redirect = location.href;
       </script>
       <meta http-equiv="refresh" content="0;URL='/typography-course/'">
     </head>
   </html>
   ```
3. **Restoration script in index.html** - Add before app loads:
   ```html
   <script>
     (function() {
       var redirect = sessionStorage.redirect;
       delete sessionStorage.redirect;
       if (redirect && redirect !== location.href) {
         history.replaceState(null, null, redirect);
       }
     })();
   </script>
   ```

This ensures direct URL access and page refreshes work correctly on GitHub Pages.
