# Software Engineer Portfolio

A modern, responsive portfolio website built with HTML5, Bootstrap 5.3, and vanilla JavaScript (ES2022+).

## Tech Stack

| Category | Technology |
|----------|------------|
| Markup | HTML5 |
| Styling | CSS3, Bootstrap 5.3.x |
| Scripting | Vanilla JavaScript (ES Modules) |
| Icons | Bootstrap Icons |
| Fonts | Google Fonts (Inter, JetBrains Mono) |
| Animations | AOS, GSAP, Typed.js, CountUp.js |

## Run Locally

```bash
cd portfolio
python -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080).

## Development Phases

- [x] **Phase 1** — Project foundation & architecture
- [x] **Phase 2** — Design system & global components
- [x] **Phase 3** — Navigation & hero section
- [x] **Phase 4** — About me & skills
- [x] **Phase 5** — Featured projects
- [x] **Phase 6** — Experience, education & certifications
- [x] **Phase 7** — Statistics, testimonials & blog
- [x] **Phase 8** — Contact, footer & UX
- [x] **Phase 9** — Dark mode, animations & optimization
- [x] **Phase 10** — SEO, accessibility & deployment prep

## Production Checklist (Phase 10)

### SEO
- [x] Meta title & description on all pages
- [x] Open Graph tags
- [x] Twitter Card tags
- [x] JSON-LD structured data (Person, ContactPage, ProfilePage)
- [x] Canonical URLs
- [x] `robots.txt` and `sitemap.xml`

### Accessibility
- [x] Semantic HTML (`header`, `main`, `nav`, `footer`, `section`, `article`)
- [x] ARIA labels on interactive elements
- [x] Skip-to-content link
- [x] Visible `:focus-visible` indicators
- [x] Form labels and error announcements
- [x] Carousel ARIA controls
- [x] Color contrast via CSS variables (light + dark themes)

### Testing — Verify Before Deploy

| Test | How |
|------|-----|
| Mobile responsiveness | Chrome DevTools → device toolbar (320px–1440px) |
| Cross-browser | Chrome, Edge, Firefox, Safari |
| Form validation | Submit empty/invalid fields on `/contact.html` |
| Navigation | All nav links, mobile menu, active states |
| Dark mode | Toggle theme, refresh page — preference persists |
| Animations | Counters, typing, AOS scroll, carousel |
| Broken links | Replace `#` blog links and placeholder URLs |
| Lighthouse | Target 95+ Performance, Accessibility, Best Practices, SEO |

### Performance Optimizations
- Theme applied before paint (inline script) — prevents flash
- Google Fonts with `display=swap`
- Lazy loading ready: use `loading="lazy"` on `<img>` tags
- ES modules loaded with `type="module"`
- Reduced motion respected via `prefers-reduced-motion`

### Deploy
1. Replace all `yourdomain.com`, `Your Name`, social URLs, and email
2. Add real images to `assets/images/` and update blog/project cards
3. Add `resume/resume.pdf`
4. Add `assets/images/og-image.png` for social sharing
5. Connect contact form to a backend (Formspree, Netlify Forms, etc.)
6. Deploy to GitHub Pages, Netlify, or Vercel
7. Update `sitemap.xml` and `robots.txt` with production domain

## License

MIT
