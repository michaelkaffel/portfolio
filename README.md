# michaelkaffel.com

Personal portfolio site for Michael Kaffel — QA engineer and full-stack developer.

**Live at:** [michaelkaffel.com](https://michaelkaffel.com)

---

## Stack

- **Framework:** Vite + React 19
- **Routing:** React Router v7
- **Styling:** Tailwind CSS v3 with CSS custom properties for theming
- **Icons:** react-icons
- **Email:** EmailJS (contact form)
- **Analytics:** Vercel Web Analytics (cookieless)
- **Deployment:** Vercel (auto-deploy on push to `main`)

---

## Pages

| Route | Description |
|---|---|
| `/` | Hero with background image and skills ticker |
| `/about` | Background, journey, and skills |
| `/projects` | Featured projects with tech stack and links |
| `/qa-testing` | QA background, testing philosophy, and Playwright work |
| `/contact` | EmailJS-powered contact form |

---

## Features

### Design System
All brand colors are defined as CSS custom properties in `:root` (`src/index.css`) and mapped to Tailwind color names in `tailwind.config.js` (`surface-*`, `line`, `ink-*`, `accent`, `link`, `success`, `error`, `on-image-*`), making global adjustments a single-file change.

The palette is a light, cream-based theme chosen to sit alongside two related sites, [Down By The River Development](https://downbyriverdev.com) and Where Was That:

- **Backgrounds:** cream page, nav and footer (`#FBF7F0`), white cards, warm sand alternate sections
- **Text:** pine headings (`#16323E`, shared with Where Was That) and slate body text
- **Accent:** terracotta buttons (`#A85A33`, shared with Down By The River) with white text
- **Links, tags and labels:** river teal (`#3B6B78`)

Every text color meets WCAG AA contrast (4.5:1) on the solid backgrounds it is used on; hero text sits on a photo and is checked by eye. Terracotta is kept to button fills and labels on the page and card backgrounds, where it passes.

Tailwind v3 cannot apply opacity modifiers (`bg-x/90`) to `var()` colors, so the tokens are used at full opacity.

### Hero
The homepage hero uses a mossy forest background image, which carries the site's green. Text on the photo uses its own `on-image` tokens (cream, sage and peach) so it stays readable, and the primary button uses the terracotta accent. A cream, horizontally scrolling CSS ticker displays technology icons via react-icons, built from a duplicated array to create a seamless loop using a `translateX` keyframe animation.

### ShimmerTags
A custom `ShimmerTags` component applies a sequential shimmer to skill and technology tags on the Projects and QA & Testing pages: the active tag is fully opaque and its neighbors fade toward the background. An optional `subtle` prop gives a gentler fade.

### Contact Form
The contact form is wired to EmailJS and sends messages directly to email without a backend. Form state is managed with React controlled inputs.

### Privacy & Accessibility
A `PrivacyModal` component (a native `<dialog>`) explains what the site collects and its WCAG 2.2 AA accessibility commitment. It opens from the footer link and from any URL ending in `#privacy`, closes with the close button, Esc, a backdrop click or browser Back, and removes the hash on close. The site sets no cookies (Vercel Web Analytics is cookieless), so there is no cookie banner. If a service that sets cookies is added, the modal copy and its date need updating, and a consent banner is needed.

### Navigation
All five routes share a consistent navbar with the MK mountain-peak logo. A `useDocumentTitle` hook sets the page title on every route. A `vercel.json` SPA rewrite ensures direct URL navigation works in production.

---

## Local Development

```bash
npm install
npm run dev
```

Requires a `.env` file with EmailJS credentials:

```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

---

## Author

[Michael Kaffel](https://michaelkaffel.com)
