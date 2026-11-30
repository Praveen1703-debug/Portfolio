# Developer Portfolio — Engineering Excellence

A modern, performance-optimized developer portfolio built with **React 18 + Vite + Tailwind CSS**, inspired by craftwork.design's design philosophy.

---

## ✦ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 |
| Build Tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| Animation | Framer Motion |
| Icons | Lucide React |
| Intersection | react-intersection-observer |
| Fonts | Syne (display) + DM Sans (body) + DM Mono |

---

## ✦ Project Structure

```
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Cursor.jsx          # Custom magnetic cursor
│   │   ├── Navbar.jsx          # Fixed nav with scroll progress
│   │   ├── Hero.jsx            # Animated hero with role cycling
│   │   ├── TechMarquee.jsx     # Infinite tech stack ticker
│   │   ├── Projects.jsx        # Filterable project grid
│   │   ├── Skills.jsx          # Animated skill bars
│   │   ├── Experience.jsx      # Tabbed experience section
│   │   ├── Contact.jsx         # Contact form + socials
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolio.js        # All content data (projects, skills, exp)
│   ├── hooks/
│   │   └── index.js            # useTheme, useScrollProgress, useCursor
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css               # Tailwind + custom utilities
├── index.html
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## ✦ Features

### Performance
- ⚡ Vite for instant HMR and optimized builds
- 📦 Manual chunk splitting (vendor, motion)
- 🖼️ Lazy load with `react-intersection-observer`
- 🎯 CSS-only animations where possible

### Design
- 🌙 Dark/Light mode with `localStorage` persistence
- 🖱️ Custom magnetic cursor with `mix-blend-mode: difference`
- 📜 Scroll progress indicator
- ✨ Staggered entrance animations
- 🎨 Craftwork-inspired editorial layout

### UX
- 🔍 Dynamic project filtering by category
- 📊 Animated skill progress bars (triggered on scroll)
- 💼 Tabbed experience timeline
- 📱 Fully responsive (mobile-first)

---

## ✦ Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## GitHub Pages Deployment

The `main` branch is deployed to GitHub Pages by the workflow in
`.github/workflows/deploy.yml`. Set the repository's Pages source to **GitHub
Actions** in **Settings → Pages**. The site will be available at
https://praveen1703-debug.github.io/Portfolio/.

---

## ✦ Customization

### Update Your Info
Edit `src/data/portfolio.js` to update:
- Projects (title, description, stack, outcomes)
- Skills (categories, levels)
- Experience (companies, roles, bullet points)
- Stats (years, projects, stars)

### Design Tokens
All color/font tokens live in `tailwind.config.js`:
```js
colors: {
  lime: '#CBFF47',      // Primary accent
  violet: '#7B61FF',    // Secondary accent
  coral: '#FF6B47',     // Tertiary accent
}
```

### Add GitHub API Integration
In `src/hooks/index.js`, add:
```js
export function useGitHubStats(username) {
  const [stats, setStats] = useState(null);
  useEffect(() => {
    fetch(`https://api.github.com/users/${username}`)
      .then(r => r.json())
      .then(setStats);
  }, [username]);
  return stats;
}
```

---

## ✦ Deployment

### Vercel (Recommended)
```bash
npx vercel --prod
```

### Netlify
```bash
npm run build
# Upload dist/ folder or connect repo
```

### GitHub Pages
```bash
npm run build
# Configure vite.config.js base: '/repo-name/'
```

---

## ✦ Architecture Notes

- **Data Layer** (`/data`): All content separated from UI — makes updates trivial
- **Hook Layer** (`/hooks`): Business logic extracted to custom hooks (theme, scroll, cursor)
- **Component Layer**: Purely presentational, receives data via props or imports from data layer
- **CSS Strategy**: Tailwind utility-first with `@layer components` for repeated patterns

---

## ✦ Lighthouse Targets

| Metric | Target |
|--------|--------|
| Performance | ≥ 95 |
| Accessibility | ≥ 98 |
| Best Practices | 100 |
| SEO | ≥ 95 |

---

*Built with obsessive attention to craft.*
