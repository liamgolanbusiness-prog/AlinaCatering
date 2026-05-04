# אלינה — מגשי אירוח בהתאמה אישית

Mobile-first Hebrew/RTL website for Alina Shapira's custom catering platter business.

## What's inside

- `index.html` — single-page site (hero, about, services, gallery, process, events, testimonials, contact, footer)
- `styles.css` — design system, animations, responsive layout
- `script.js` — interactions, scroll reveals, form → WhatsApp handoff
- `robots.txt` / `sitemap.xml` — SEO

## Local preview

Open `index.html` directly in a browser, or run any static server:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Customising

All copy lives in `index.html`. Replace the placeholder phone number `972520000000` (4 occurrences across `index.html` and `script.js`) with the real WhatsApp number, swap the Unsplash images for real product photos, and update the email/social links in the contact section and footer.

Design tokens (colors, fonts, spacing) are at the top of `styles.css` under `:root`.
