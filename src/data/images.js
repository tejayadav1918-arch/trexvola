// Remote stock photography (Unsplash). Every <SmartImage> has a branded fallback,
// so the site still looks right if an image is unavailable or offline.
// To use your own photos, drop files in /public/images and change the URLs below
// (e.g. '/images/hero.jpg').
const u = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&q=70&w=${w}`;

export const images = {
  hero: u('photo-1494412574643-ff11b0a5c1c3', 2000), // container ship
  heroAbout: u('photo-1578575437130-527eed3abbec', 2000), // containers
  heroNetwork: u('photo-1436491865332-7a61a109cc05', 2000), // cargo aircraft
  heroContact: u('photo-1586528116311-ad8dd3c8310d', 2000), // warehouse
  intro: u('photo-1553413077-190dd305871c', 1200), // warehouse operations
  why: u('photo-1601584115197-04ecc0da31d7', 1200), // trucks
  hyderabad: u('photo-1572455044327-7348c1be7267', 1200),
  air: u('photo-1569154941061-e231b4725ef1', 1200),
  sea: u('photo-1494412574643-ff11b0a5c1c3', 1200),
  road: u('photo-1519003722824-194d4455a60c', 1200),
  customs: u('photo-1568219656418-15c329312bf1', 1200),
  warehouse: u('photo-1586528116311-ad8dd3c8310d', 1200),
  door: u('photo-1566576912321-d58ddd7a6088', 1200),
  docs: u('photo-1450101499163-c8848c66ca85', 1200),
  pharma: u('photo-1587854692152-cbe660dbde88', 900),
  textile: u('photo-1558171813-4c088753af8f', 900),
  electronics: u('photo-1518770660439-4636190af475', 900),
  ecommerce: u('photo-1607082348824-0a96f2a4b9da', 900),
  manufacturing: u('photo-1565793298595-6a879b1d9492', 900),
};
