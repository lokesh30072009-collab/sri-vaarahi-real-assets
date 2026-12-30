# Architecture: TerraVerde Estates

## Stack
- **Framework**: Next.js 16 (App Router) + TypeScript — SSR/SSG routing for `/`, `/blog/[slug]`, `/projects/[slug]`, and `/api/visitors`.
- **Styling**: Tailwind CSS + CSS custom properties (`src/app/globals.css` synced with `replica/design/tokens.json`).
- **Icons & Sliders**: `lucide-react` for crisp accessible icons; `swiper` for `HeroSlider`, `AwardsCarousel`, `TestimonialsSlider`, and `BlogCarousel`.
- **Data Layer**: Typed mock data in `src/data/` (`navigation.ts`, `hero.ts`, `projects.ts`, `pillars.ts`, `awards.ts`, `testimonials.ts`, `blogs.ts`).

## Folder Structure
```text
src/
├── app/
│   ├── api/visitors/route.ts
│   ├── blog/[slug]/page.tsx
│   ├── projects/[slug]/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AboutSection.tsx
│   ├── AwardsCarousel.tsx
│   ├── BlogCarousel.tsx
│   ├── BrandArtwork.tsx
│   ├── ChatWidget.tsx
│   ├── Footer.tsx
│   ├── HeroSlider.tsx
│   ├── Navbar.tsx
│   ├── TestimonialsSlider.tsx
│   └── WhyChooseUs.tsx
├── context/
│   └── LanguageContext.tsx
└── data/
    ├── awards.ts
    ├── blogs.ts
    ├── hero.ts
    ├── navigation.ts
    ├── pillars.ts
    ├── projects.ts
    └── testimonials.ts
```
