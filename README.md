# Baseline — Genomics for a Healthier Tomorrow

The official static website for **Baseline Genomics** (`dnabaseline.com`), an independent clinical genomics service in Peshawar, Pakistan built by scientists behind the country's first precision medicine pilot.

Designed to be approachable, clear, accessible, and fast:
- **Hybrid Clinical Model**: Counselling, sample collection, DNA isolation, bioinformatics, variant interpretation, and clinical reporting are handled in-house in Peshawar; raw DNA sequencing is performed through vetted international partners under de-identified barcodes so patient clinical records never leave our team.
- **Palette**: Royal Purple (`#5e2292`), Dark Charcoal (`#141413`), and Warm Paper (`#faf9f5`), meeting WCAG AA contrast across text and form controls.
- **Zero Build Dependencies**: Pure HTML5, CSS3, and vanilla JavaScript ready to deploy directly to GitHub Pages.

---

## Directory Structure

```
website/
├── index.html        # Main landing page with semantic HTML5 & Schema.org JSON-LD
├── 404.html          # Branded 404 page for GitHub Pages routing
├── style.css         # Stylesheet with WCAG-checked tokens, responsive layouts & motion
├── main.js           # Accessible tabs, Formspree AJAX handler, mobile drawer & FAQ transitions
├── robots.txt        # Crawler permissions (dnabaseline.com)
├── sitemap.xml       # XML sitemap (dnabaseline.com)
├── README.md         # Deployment & configuration notes
└── assets/           # Brand marks, favicon & team photography
    ├── logo-wordmark.svg  # Crisp vector wordmark
    ├── favicon.png        # 256x256 B-DNA emblem favicon
    ├── logo-purple.png    # Social/OG share banner image
    └── team/              # Clinical & scientific leadership portraits
```

---

## Endpoints & Configuration

- **Domain**: `https://dnabaseline.com`
- **WhatsApp**: `+92 333 5553255` (`https://wa.me/923335553255`)
- **Email**: `info@dnabaseline.com`
- **Instagram**: `https://www.instagram.com/dnabaseline/`
- **Contact Form**: Formspree (`https://formspree.io/f/mdeevkrj`) submitted inline via `fetch()` without leaving the page.

### Custom Domain (`dnabaseline.com`) on GitHub Pages

1. In your GitHub repository **Settings** → **Pages**, enter `dnabaseline.com` under **Custom domain** and enable **Enforce HTTPS**.
2. Point DNS `A` records at GitHub Pages (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and/or a `CNAME` record for `www` to `dnabaseline.github.io`.
