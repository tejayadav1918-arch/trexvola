# TREXVOLA CARGO: Website

React + Vite + Tailwind CSS + React Router + Framer Motion + React Helmet Async. Frontend only.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
```

## Before going live

1. **Statistics** (`src/pages/Home.jsx`): 500+ / 50+ / 24/7 / 100% are illustrative placeholders. Replace with verified figures, then set `ILLUSTRATIVE_STATS = false`.
2. **Testimonials** (`src/pages/Home.jsx`): sample text labelled "Sample". Replace with verified customer feedback.
3. **Photos** (`src/data/images.js`): images are hotlinked from Unsplash, with a branded fallback if one fails to load. For production, put your own optimised photos in `public/images/` and point the URLs there.
4. **Contact form**: there is no backend. It validates and shows a success message, but nothing is sent or stored. To receive enquiries, connect a form service (Formspree, EmailJS, etc.) or your own API in `src/components/ContactForm.jsx`.
5. **Social icons**: none included, as no real profiles were provided.
6. **Deployment**: single-page app routing needs a fallback to `index.html` on your host (e.g. Netlify `_redirects`: `/* /index.html 200`).

## Structure

`src/data/` holds the editable content: company details, services, FAQs, navigation, industries, images.
