# Hardened.be — Static Single-Page App

Ultra-lightweight static single-page application for **Hardened.be** (zero build step, zero runtime frameworks, zero external CDN requests).

## Payload Comparison

| Metric | Old React/MUI Site | New Static SPA |
| --- | --- | --- |
| JavaScript | ~3,876 KB (+ 19.6 MB `.map`) | 12.6 KB (~3.8 KB gzip) |
| CSS | ~16 KB + Google Fonts + FontAwesome 5 | 15.2 KB (~3.5 KB gzip) |
| HTML | 0.8 KB shell (client-rendered) | 17.3 KB (~4.0 KB gzip) |
| Hero image | 1,489 KB (6249×3981 JPEG) | 67.4 KB desktop WebP / 30.5 KB mobile WebP |
| External blocking requests | 3+ CDN stylesheets/fonts | 0 |

---

## Deploying to GitHub Pages

### 1. Push this directory to a GitHub repository

```bash
cd F:\hardened.be-static
git init -b main
git add .
git commit -m "Initial static SPA for hardened.be"
git remote add origin https://github.com/thomaxxl/hardened.be.git
git push -u origin main
```

### 2. Enable GitHub Pages

1. Open your repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)` → click **Save**.
3. Under **Custom domain**:
   - GitHub automatically detects the committed `CNAME` file (`hardened.be`), or enter `hardened.be` and click **Save**.
4. Once DNS propagates and GitHub provisions the Let's Encrypt certificate, check **Enforce HTTPS**.

---

## DNS Configuration (`hardened.be` + `www.hardened.be`)

Configure the following records at your `.be` DNS provider (remove any old `A`/`AAAA`/`CNAME` records on `@` and `www` that point to a previous host):

### Apex domain (`hardened.be` / `@`)

| Type | Host / Name | Value |
| --- | --- | --- |
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |

*(Recommended IPv6 support)*

| Type | Host / Name | Value |
| --- | --- | --- |
| `AAAA` | `@` | `2606:50c0:8000::153` |
| `AAAA` | `@` | `2606:50c0:8001::153` |
| `AAAA` | `@` | `2606:50c0:8002::153` |
| `AAAA` | `@` | `2606:50c0:8003::153` |

### `www` subdomain (`www.hardened.be`)

| Type | Host / Name | Value |
| --- | --- | --- |
| `CNAME` | `www` | `thomaxxl.github.io.` |

> **Note:** With `CNAME` set to `hardened.be` and both `@` and `www` DNS records configured, GitHub Pages automatically redirects `http(s)://www.hardened.be` → `https://hardened.be` with a valid TLS certificate covering both hostnames. (Leave existing `MX`, `TXT`, and `drupal.hardened.be` records untouched.)

### Optional: Verify DNS before enabling Enforce HTTPS

```powershell
Resolve-DnsName hardened.be -Type A
Resolve-DnsName www.hardened.be -Type CNAME
```

---

## Wiring the Contact Form Later

The contact form UI in `index.html` is ready for any static form endpoint (e.g., Formspree, Web3Forms, or a Cloudflare Worker):

1. Open `index.html` and find `<form class="contact-form" id="contact-form" data-endpoint="" novalidate>`.
2. Set `data-endpoint="https://formspree.io/f/<your-form-id>"` (or your own JSON endpoint).
3. `app.js` will automatically submit via `POST` with `application/json` and display live success/error states.
