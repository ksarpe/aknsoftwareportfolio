# Project screenshots

The phone on the home page scrolls through `mobile-1.png` of every project
listed in `src/components/projects.ts` (app icons live in `public/logos/`).

    beezz/        mobile-1.png
    debatly/      mobile-1.png
    skinsoclean/  mobile-1.png
    frosthood/    mobile-1.webp  (the App Store hero shot fitted to 1170x2532; WebP keeps it at 150 KB)

- mobile-*: raw phone screenshot, 1170×2532 px (9:19.5), no device frame —
  the page draws the frame.
- PNG, under ~500 KB each (these are served unoptimized).

The `desktop-*.png` files and `analytics/` are not used by the current page.
