

## Portfolio Website - Home Page Implementation Plan

### Design Analysis from Screenshots

The design is a single-page portfolio for **Joseph Sanyaolu, Product Designer** with these sections:

1. **Navbar**: "Joseph Sanyaolu" left, "Home | Work | About | Contact" right, sticky
2. **Hero**: Large serif heading "Joseph Sanyaolu", subtitle about product design, circular portrait photo (168px), two CTAs: "View Selected Work" (filled) and "Download Resume" (outline)
3. **Featured Work / Selected Projects**: "FEATURED WORK" label, serif heading, 3 project cards with images, category badge, title, description, "View Case Study" link
4. **More Product Work**: "ADDITIONAL WORK" label, 2 cards (Motobills, ParkT App) with badge, title, description, "View Live" external link, plus "See More Work" button
5. **About Me Preview**: "ABOUT ME" label, large serif quote, skill tags (Product Strategy, User Research, etc.), body text, "Learn More About Me" CTA
6. **Let's Connect CTA**: Centered, "Have a project in mind?", "Get in Touch" button + "Download Resume" button
7. **Footer**: Name, tagline, nav links, copyright, social links (LinkedIn, Behance, GitHub)

**Removed**: The section between CTA and footer showing name + nav (per user request).

### Typography
- Headings: Serif font (likely Playfair Display or similar)
- Body: Sans-serif
- Section labels: Uppercase, tracked, small

### Color Palette
- Background: White/light gray (#f9f9f6 warm white)
- Text: Near-black
- Accent: Dark navy blue (CTAs)
- Cards: White with subtle border
- Category badges: Light rounded pills

### Implementation Plan

**1. Set up typography and global styles**
- Add Google Font (Playfair Display for serif headings) via index.html
- Update CSS variables and add font utility classes

**2. Create shared layout components**
- `Navbar` - sticky header with name + nav links (Home, Work, About, Contact)
- `Footer` - name, tagline, nav, copyright, social links
- `SectionLabel` - reusable uppercase tracked label component

**3. Build Home page sections**
- `HeroSection` - large name, subtitle, portrait placeholder, two CTAs
- `FeaturedWorkSection` - 3 project cards in grid with images (placeholder), category, title, desc, "View Case Study" link to `/work/:slug`
- `MoreWorkSection` - 2 simpler cards with "View Live" (opens new tab), "See More Work" button
- `AboutPreviewSection` - quote, skill tags, body text, "Learn More About Me" link
- `ConnectSection` - centered CTA with "Get in Touch" + "Download Resume"

**4. Create project data structure**
- `src/data/projects.ts` with all 5 main projects (Paytal, EcoBank, Shooty, LMS, Yelen) and 2 additional (Motobills, ParkT App)
- Each project has: slug, title, category, description, image placeholder, liveUrl (for additional work)

**5. Set up routing**
- `/` - Home
- `/work` - Work page (placeholder for now)
- `/work/:slug` - Individual project page
- `/about` - About page (placeholder)
- `/contact` - Contact page (placeholder)

**6. Build individual project page template**
- `src/pages/ProjectDetail.tsx` with sections:
  - Overview
  - Problem & Goal
  - Role
  - Research Insights
  - Design Exploration (flows, wireframes, iterations)
  - Final Solution
  - Key Decisions
  - Outcome & Reflection
- Placeholder content for each project, styled consistently with the portfolio aesthetic

**7. Responsive design**
- Mobile: Single column layout, hamburger menu, stacked hero, full-width cards
- Tablet: 2-column project grid
- Desktop: 3-column featured projects, side-by-side hero layout

### Files to Create/Modify

| File | Action |
|------|--------|
| `index.html` | Add Google Fonts link |
| `src/index.css` | Update CSS variables, add font classes |
| `src/App.tsx` | Add routes |
| `src/data/projects.ts` | Project data |
| `src/components/Navbar.tsx` | Navigation |
| `src/components/Footer.tsx` | Footer |
| `src/components/SectionLabel.tsx` | Reusable label |
| `src/components/HeroSection.tsx` | Hero |
| `src/components/FeaturedWorkSection.tsx` | Featured projects |
| `src/components/MoreWorkSection.tsx` | Additional work |
| `src/components/AboutPreviewSection.tsx` | About preview |
| `src/components/ConnectSection.tsx` | CTA section |
| `src/pages/Index.tsx` | Compose home page |
| `src/pages/Work.tsx` | Work page placeholder |
| `src/pages/ProjectDetail.tsx` | Individual project page |
| `src/pages/About.tsx` | About page placeholder |
| `src/pages/Contact.tsx` | Contact page placeholder |

