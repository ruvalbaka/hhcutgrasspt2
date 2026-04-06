# H&H Cut Grass — Premium Lawn Care Website

> Hot Springs, AR lawn care website built to outperform every competitor in the market.

## Quick Start

This is a static HTML/CSS/JS website. No build tools required.

### Local Preview
Open `site/index.html` in your browser, or use a local server:

```bash
# Using Python
cd site && python -m http.server 8080

# Using Node.js
npx serve site

# Using VS Code
# Install "Live Server" extension, right-click index.html → "Open with Live Server"
```

### Deploy to Vercel (Recommended)
```bash
npm i -g vercel
cd site
vercel
```

### Deploy to Netlify
1. Go to [netlify.com](https://www.netlify.com)
2. Drag the `site/` folder onto the deploy area
3. Done — you'll get a live URL instantly

### Deploy to GitHub Pages
1. Push the `site/` folder to a GitHub repo
2. Go to Settings → Pages → Source: Deploy from branch → `/site` folder
3. Your site will be live at `yourusername.github.io/repo-name`

---

## Before You Go Live — Checklist

### 1. Replace Placeholders
Search the codebase for these and replace them all:

| Placeholder | Replace With |
|-------------|-------------|
| `H&H Cut Grass` | Your business name |
| `(501) XXX-XXXX` | Your real phone number |
| `+1501XXXXXXX` | Your phone in tel: format (e.g., +15015551234) |
| `info@yourcompany.com` | Your real email |
| `https://www.yourcompany.com` | Your real domain |
| `Service Photo Placeholder` | Real service photos |
| `Team Photo Placeholder` | Real team/founder photo |
| `Google Maps Embed Placeholder` | Google Maps iframe embed |
| `Placeholder review` | Real customer testimonials |
| `3D Asset Placeholder` | Your Nano Banana 3D render |

### 2. Set Up Form Backend
The contact forms need a backend to receive submissions. Options:
- **[Formspree](https://formspree.io)** — Free tier, easiest setup. Change `action="#"` to `action="https://formspree.io/f/your-form-id"`
- **[Netlify Forms](https://docs.netlify.com/forms/setup/)** — Add `netlify` attribute to `<form>` tag. Free with Netlify hosting.
- **Google Forms** — Free, embed or redirect

### 3. Add Real Photos
- Service photos: minimum 1200x800px, consistent warm tone
- Before/after gallery: same angle, same framing, different result
- Team photo: action shot preferred over posed portrait

### 4. Set Up Google Business Profile
This is MORE important than the website for local leads:
1. Go to [business.google.com](https://business.google.com)
2. Claim or create your listing
3. Add photos, hours, services, service area
4. Start collecting reviews

### 5. Connect Domain
- Buy a domain (Namecheap, Google Domains, GoDaddy)
- Point DNS to your hosting provider (Vercel/Netlify)
- SSL is automatic on both platforms

---

## Tech Stack

| Component | Technology |
|-----------|-----------|
| HTML | Semantic HTML5 |
| CSS | Custom properties, Grid, Flexbox |
| JavaScript | Vanilla JS |
| Animations | GSAP 3.12 + ScrollTrigger |
| Fonts | Plus Jakarta Sans + Inter (Google Fonts) |
| Icons | Inline SVG (Feather Icons) |
| SEO | Schema.org LocalBusiness, Open Graph, XML Sitemap |

## File Structure

```
site/
├── index.html          # Homepage (lead generation)
├── services.html       # Detailed service pages
├── about.html          # Company story & values
├── contact.html        # Contact form & info
├── 404.html            # Custom 404 page
├── sitemap.xml         # XML sitemap for search engines
├── robots.txt          # Search engine directives
├── css/
│   └── styles.css      # All styles (700+ lines)
├── js/
│   └── main.js         # GSAP animations, nav, interactions
└── assets/             # Images, logos, fonts (add yours here)
```

## Research Deliverables

```
research/
├── 01-client-brand.md          # Competitor (Turner's) brand extraction
├── 02-competitor-analysis.md   # Full niche competitive analysis
├── 03-build-brief.md           # Master build document
├── niche-analysis-report.md    # Client-facing lead magnet report
└── 04-quality-audit.md         # Final quality audit (after build)
```

---

## Cost Breakdown (What Makes This a $12K Site)

| Item | Value |
|------|-------|
| Competitive research & niche analysis | $2,000 |
| Brand strategy & design direction | $1,500 |
| Custom design (no templates) | $3,000 |
| GSAP scroll animations & interactions | $2,000 |
| SEO setup (schema, sitemap, meta, structure) | $1,500 |
| Mobile-first responsive development | $1,000 |
| Content strategy & copywriting | $1,000 |
| **Total** | **$12,000** |

---

Built with research, strategy, and code — not a template.
