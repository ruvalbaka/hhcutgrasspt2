# Phase 3: Website Build Brief

> Master document driving the entire build. Every design and content decision is backed by competitor data from Phase 1 & 2.

---

## Design Direction

### Color Palette

We're going dark and premium. Every competitor in Hot Springs uses light backgrounds with green accents. We'll stand out immediately with a dark-mode hero and rich earth tones.

| Role | Hex | Name | Reasoning |
|------|-----|------|-----------|
| Primary Dark | `#1A1A2E` | Midnight | Dark hero sections — nobody in the market does this |
| Primary Green | `#2D6A4F` | Forest | Rich, mature green — not the childish #BADA55 Turner's uses |
| Accent Gold | `#D4A853` | Harvest Gold | Premium feel — gold reads as "quality" in service industries |
| Light BG | `#F8F6F0` | Warm White | Warm cream backgrounds for light sections — softer than pure white |
| Text Dark | `#1A1A1A` | Near Black | Primary body text |
| Text Light | `#F8F6F0` | Cream | Text on dark sections |
| Success | `#52B788` | Spring | For CTAs, success states, "available" badges |

### Typography Pairing

| Role | Font | Weight | Why |
|------|------|--------|-----|
| Headings | **Plus Jakarta Sans** | 700, 800 | Modern geometric sans — sharper than Avenir, more personality than Inter. Free on Google Fonts. |
| Body | **Inter** | 400, 500 | Best readability at all sizes, system-font fallback. Free on Google Fonts. |
| Accent | **Plus Jakarta Sans** | 500 italic | For testimonial quotes and callouts |

### Photography & Asset Style
- **Hero:** 3D asset placeholder (Nano Banana) — cinematic, dark background
- **Section backgrounds:** Dark/light alternating rhythm
- **Service photos:** Clean, well-lit, consistent filter/tone (warm)
- **Team photos:** Candid action shots, not posed portraits
- **Before/after:** Side-by-side slider component
- **Icons:** Custom SVG line icons in gold accent color

### Animation Strategy
All powered by GSAP + ScrollTrigger:
- **Hero:** Staggered text reveal + parallax background
- **Section entrances:** Fade-up with slight Y offset (60px), staggered for multi-element sections
- **Service cards:** Scale-up on scroll-enter
- **Stats/numbers:** Count-up animation on scroll
- **Testimonials:** Horizontal scroll carousel
- **CTA buttons:** Magnetic hover effect + subtle scale
- **Navigation:** Blur backdrop + shrink on scroll
- **Parallax:** Depth layers on hero and section dividers

### What to AVOID
Based on competitor weaknesses:
- ❌ Keyword-stuffed copy (Turner's problem)
- ❌ Broken third-party widgets (Advance's expired Trustindex)
- ❌ Stock photos that look generic
- ❌ Long, unbroken paragraphs
- ❌ H6 tags for non-heading content
- ❌ Cookie consent banners that dominate the page (Lawn Doctor)
- ❌ "Skip to Main Content" as visible text (Turner's Wix artifact)

---

## Site Architecture

### Pages to Build

| Page | File | Purpose | Primary CTA |
|------|------|---------|-------------|
| Home | `index.html` | Lead generation landing page | "Get Your Free Quote" |
| Services | `services.html` | Detailed service breakdown | "Book This Service" |
| About | `about.html` | Trust building, team story | "Meet Us / Get Quote" |
| Contact | `contact.html` | Lead capture, service area map | "Send Message" |

### Navigation Structure
```
[Logo]  Home  Services  About  Contact  [📞 Call Now]  [Get Free Quote]
```
- Sticky nav with backdrop blur
- Mobile: hamburger menu with full-screen overlay
- Phone number always visible (click-to-call on mobile)
- CTA button in nav at all times

---

## Content Framework

### Homepage — Section by Section

#### 1. Hero Section
- **Headline Options (pick one):**
  1. "Your Lawn. Our Pride." — Short, emotional, ownership-focused
  2. "Hot Springs' Most Trusted Lawn Care" — Authority + location
  3. "Premium Lawn Care. Honest Prices." — Value prop in 4 words
- **Subheadline:** "Residential lawn care & landscaping serving Garland County and beyond. Licensed, insured, and backed by 5-star reviews."
- **CTAs:** [Get Your Free Quote] [Call (501) XXX-XXXX]
- **Visual:** Nano Banana 3D asset on dark background
- **Animation:** Staggered text reveal, parallax depth

#### 2. Trust Bar
- "Licensed & Insured" | "5-Star Rated" | "Free Estimates" | "Same-Week Service"
- **Animation:** Fade-up on scroll, count-up for any numbers

#### 3. Services Overview
- 6 service cards in a 3x2 grid:
  1. Lawn Mowing & Maintenance
  2. Landscaping & Design
  3. Mulch & Flower Beds
  4. Hedge & Shrub Trimming
  5. Yard Cleanup & Leaf Removal
  6. Seasonal Treatments
- Each card: icon + title + 1-line description + "Learn More" link
- **Animation:** Staggered scale-up on scroll

#### 4. Why Choose Us
- 4 differentiators in a feature grid:
  1. "Locally Owned & Operated" — We live here, we care here
  2. "Transparent Pricing" — No hidden fees, no surprises
  3. "Reliable Scheduling" — Show up when we say we will
  4. "Satisfaction Guaranteed" — Not happy? We'll make it right
- **Animation:** Icon draw-in + text fade

#### 5. Before & After Gallery
- 3 before/after image pairs with slider
- Caption: property type + service performed
- **Animation:** Slide-in from sides

#### 6. Testimonials
- Horizontal scroll carousel with customer quotes
- Name, location, star rating, service used
- Link to Google Reviews
- **Animation:** Auto-scroll with manual control

#### 7. Service Area
- "Proudly Serving Hot Springs & Surrounding Communities"
- Visual map or illustrated area graphic
- List of communities served
- **Animation:** Map pins drop in sequentially

#### 8. CTA Section
- Full-width dark section
- "Ready to Love Your Lawn Again?"
- Estimate form (name, phone, email, service needed, address)
- **Animation:** Parallax background

#### 9. Footer
- Logo, nav links, phone, email, address
- Social media links
- "Licensed & Insured" badge
- Hours of operation
- Copyright

### Services Page
- Hero with service overview
- Individual service sections with:
  - Service name & description
  - What's included
  - Ideal for (residential/commercial)
  - Photo
  - CTA: "Get a Quote for [Service]"

### About Page
- Team/founder story
- "Why We Started" section
- Values (3-4 core values with icons)
- Team photo placeholder
- Credentials & certifications

### Contact Page
- Full estimate form
- Phone number (click-to-call)
- Email address
- Business hours
- Service area map
- Physical address

---

## SEO Strategy

### Target Keywords (based on competitor rankings)
| Priority | Keyword | Monthly Volume (est.) |
|----------|---------|----------------------|
| 1 | lawn care hot springs ar | High |
| 2 | lawn mowing hot springs arkansas | Medium |
| 3 | landscaping hot springs ar | Medium |
| 4 | lawn service near me hot springs | Medium |
| 5 | yard cleanup hot springs ar | Low-Medium |
| 6 | mulch installation hot springs | Low |
| 7 | hedge trimming hot springs ar | Low |
| 8 | lawn care garland county | Low |

### On-Page SEO Checklist
- Unique `<title>` and `<meta description>` per page
- Single H1 per page containing primary keyword
- Schema.org LocalBusiness markup
- Open Graph + Twitter Card meta tags
- XML sitemap
- Robots.txt
- Canonical URLs
- Alt text on every image
- Internal linking between service pages

---

## Conversion Playbook

### Primary Goal
Generate leads (form submissions + phone calls)

### Lead Capture Strategy
1. **Hero CTA** — "Get Your Free Quote" (above fold)
2. **Sticky nav CTA** — Always visible
3. **Mid-page CTA** — After social proof section
4. **Bottom CTA** — Full estimate form
5. **Click-to-call** — Phone number on every page, tap-to-call on mobile
6. **Exit intent** — Optional: popup with "Before you go..." offer

### Social Proof Plan
| Type | Placement | Source |
|------|-----------|--------|
| Star rating | Trust bar, testimonials | Google Reviews |
| Customer quotes | Testimonial carousel | Real customers |
| Before/after photos | Gallery section | Completed projects |
| "Licensed & Insured" badge | Trust bar, footer | Self-created |
| Satisfaction guarantee | Why Choose Us, footer | Self-created |
| Service count | Trust bar ("500+ Yards Maintained") | Business metric |

### Trust Signal Checklist
- [ ] "Licensed & Insured" badge
- [ ] Satisfaction guarantee statement
- [ ] Google Reviews integration/link
- [ ] Physical address displayed
- [ ] Phone number on every page
- [ ] Professional team photo
- [ ] Years in business (or founding year)
- [ ] Service area clearly defined
- [ ] Business hours displayed
