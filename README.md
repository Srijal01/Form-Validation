# Form Validation Demo

A React + Bootstrap form with live validation, animated UI, and a nature backdrop.

## Features
- Live validation for name, email, and password (length, format, complexity)
- Success toast-state on valid submit; submit stays disabled until all checks pass
- Glassmorphism card, gradient primary button, floating accent shapes, and animated feedback
- Fixed nature background image with soft overlay for readability
- Safari-friendly `-webkit-backdrop-filter` prefix included

## Quick Start
```bash
npm install
npm start
```
App runs at http://localhost:3000.

## File Map
- src/App.js — mounts the form component
- src/FormBootstrap.jsx — form logic, validation, and layout
- src/App.css — global styles, animations, background image
- public/index.html — base HTML template

## Validation Rules
- Name: required, min 2 chars
- Email: required, basic email format
- Password: required, min 8 chars, at least one capital letter and one number

## Customizing
- Background image: change the URL in `.app-shell` within src/App.css
- Colors/gradients: tweak `--primary` and `--primary-2` in `:root` (src/App.css)
- Animations: adjust keyframes/durations in src/App.css

## Production
- Run `npm run build` to create an optimized bundle.
