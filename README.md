# 🌐 WorldsNeed — Official Portal & Master Landing Page (`worldsneed.com`)

This standalone repository powers the official primary landing portal for **`https://worldsneed.com`**.

---

## 📁 Included Files

* **`index.html`** — Semantic HTML5 with rich typography (`Manrope` + `Plus Jakarta Sans` + `JetBrains Mono`), SEO Meta Tags, Schema.org `Organization` + `WebSite` structured data, Google Search Console verification, and GA4 measurement.
* **`styles.css`** — Dark glassmorphism theme, responsive CSS grid, WCAG AA contrast tokens, `prefers-reduced-motion` support, and keyboard `:focus-visible` styles.
* **`script.js`** — Accessible mobile navigation drawer, category filter tabs, interactive card spotlight, constellation canvas, and GA4 outbound click tracking.
* **`404.html`** — Custom branded 404 fallback page with `noindex, follow` and quick ecosystem links.
* **`_redirects` & `_headers`** — Pre-configured for Cloudflare Pages (`/index.html` → `/` 301 redirect, HSTS, CSP, Permissions-Policy, and asset caching).
* **`robots.txt` & `sitemap.xml`** — Search engine crawling directives and XML sitemap.
* **`favicon.ico`, `favicon.svg`, `favicon-48x48.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `site.webmanifest`, & `og-image.png`** — Multi-size brand icons, web app manifest, and `1200×630` Open Graph card.

---

## 🚀 How to Preview Locally

Serve the directory locally (or open `index.html` in Chrome / Edge):

```bash
npx serve .
```

No build tools or package managers are required.

---

## ⚡ How to Deploy on Cloudflare Pages for `worldsneed.com`

### Step 1: In your Cloudflare Dashboard
1. Go to **Workers & Pages** ➔ Click **Create application** ➔ Click **Pages** ➔ **Connect to Git**.
2. Select your repository: **`Ravik0892/worldsneed.com`**.

### Step 2: Set Build Settings
* **Project Name**: `worldsneed-portal` (or `worldsneed-home`)
* **Production branch**: `main`
* **Framework preset**: `None`
* **Build command**: *(leave empty)*
* **Build output directory**: *(leave empty)*
* **Root directory**: *(leave empty / root)*

### Step 3: Connect Your Domain (`worldsneed.com`)
1. Go to **Custom domains** ➔ **Set up a custom domain**.
2. Activate `worldsneed.com` and configure `www.worldsneed.com` to redirect cleanly (`301`) to `https://worldsneed.com/`.

---

## 🔗 Live Projects Linked in the Landing Page

1. **OmniTool Hub**: `https://omnitool.worldsneed.com` (49 Suites • 85+ Client-Side Utilities)
2. **WordsNeed Dictionary**: `https://words.worldsneed.com` (Vocabulary & Multilingual Explorer)
3. **Cyber Bird: Neon Flight**: `https://worldsneed.itch.io/cyber-bird-neon-flight`
4. **WorldsNeed Blog**: `https://blog.worldsneed.com` (Guides, Ideas & Practical Solutions)
5. **WorldsNeed Digital Shop**: `https://shop.worldsneed.com` (Templates, Planners & Finance Trackers)
6. **Origin Math Studio**: `https://origin-studio.pages.dev` (Kid Practice Mode, Visual Math & Pattern Teaching Studio)
7. **Future Roadmap**: `learn.worldsneed.com`, AI Content & Media Studio, and WorldsNeed Open Kits.
