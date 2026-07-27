# Yildiz Kids Nursery & Preschool — Demo Site

| | |
|---|---|
| **Business** | Yildiz Kids Nursery & Preschool (يلدز كيدز) |
| **Category** | Preschool / Nursery |
| **Location** | Al Jafn, Amman, Jordan |
| **Phone** | +962 7 9763 3338 |
| **Hours** | Sunday – Thursday, 8:00 AM – 5:00 PM · Friday & Saturday closed |
| **pitch_type** | site |
| **Build date** | 2026-07-27 |
| **Demo URL** | https://aro-software.github.io/demo-yildiz-kids-nursery-preschool/ |

## Art direction

"Yıldız" is Turkish for **star**, and the whole identity is built on it. The page travels
the sky the way a child travels the nursery day: a deep-indigo night hero, a dawn gradient
through the programme section, full daylight cream for the day/why section, and back to
dusk at enrolment.

- **Palette** — night `#0D1130`, night-2 `#161B47`, dusk `#33296A`, lilac `#A98CE0`,
  gold `#F5C445`, cream `#FDF4E6`, ink `#241C3C`.
- **Type** — Baloo Bhaijaan 2 (Arabic display), Almarai (Arabic body),
  Fraunces (Latin wordmark, `&text=` subset so it costs almost nothing).
- **Signature** — a constellation system: a gold hairline spine down the RTL right rail
  with a star node per section; programme levels ranked by **star magnitude**
  (★ → ★★★★) because the age bands genuinely are a sequence; and **قوس اليوم**, an arc
  plotting the real 8:00 → 5:00 opening hours as a star crossing the sky right-to-left.

There is **no photography** for this business. Every graphic is hand-authored inline SVG
or CSS gradient — nothing is fetched from the internet, no stock, no placeholders.

## Content policy

Only verified facts are shown: business name, phone, address, opening hours, and the age
bands inherent to a nursery/preschool. No invented years in operation, child counts, staff
names, testimonials, accreditations, curricula, prices or ratios. No review score is
displayed. Age ranges are explicitly labelled as indicative («الأعمار إرشادية»).

## Stack

Static single page — no backend, no build step.

```
index.html
styles.css
script.js
assets/favicon.svg
.nojekyll
```

- `lang="ar" dir="rtl"`, mobile-first (designed at 375px), fluid type via `clamp()`.
- Motion: IntersectionObserver scroll reveal, hero entrance, CSS-only star twinkle
  (opacity), condensing sticky header, arc draw-on-reveal. Transform/opacity only.
- `@media (prefers-reduced-motion: reduce)` disables every animation and shows all
  content immediately.
- Enrol CTA (`سجّل طفلك الآن` → https://wa.me/962797633338) appears in the header, hero,
  a sticky mobile bar and the contact section, plus a `tel:` link throughout.
- Google Maps embed with `loading="lazy"` and an Arabic `title`, plus a separate
  «الاتجاهات» button.
- No trackers, no cookie banner, no localStorage.

---

Demo by ARO Solutions — https://www.aro.solutions
