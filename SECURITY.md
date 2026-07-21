# Security Policy & Hardening Matrix — MySite Portfolio

## Overview
This document outlines the security measures implemented in this web repository to protect against common web vulnerabilities, client-side attacks, automated spambots, and data exfiltration.

---

## Implemented Security Controls

### 1. Cross-Site Scripting (XSS) Prevention & Input Sanitization
- **Strict Input Encoding**: All client-side contact form input fields (`name`, `email`, `subject`, `message`) are sanitized via HTML entity encoding (`&amp;`, `&lt;`, `&gt;`, `&quot;`, `&#x27;`, `&#x2F;`) in `assets/js/contact.js` prior to transmission.
- **XSS Browser Filter**: `X-XSS-Protection: 1; mode=block` meta directive enabled across all pages.

### 2. Reverse Tabnabbing & Clickjacking Defenses
- **Tabnabbing Defense**: All external hyperlinks with `target="_blank"` are explicitly tagged with `rel="noopener noreferrer"` to prevent untrusted third-party sites from manipulating `window.opener.location`.
- **Clickjacking Protection**: `X-Frame-Options: DENY` meta directive prevents embedding the portfolio within malicious `<iframe>` elements.

### 3. Anti-Spam & Automated Bot Traps
- **Honeypot Trap**: A hidden form field (`_honey`) is embedded in `contact.html`. Automated spambots filling this invisible field trigger an immediate silent drop in `contact.js`, blocking spam without disrupting user experience.

### 4. MIME-Sniffing & Referrer Protection
- **No-Sniff Enforcement**: `X-Content-Type-Options: nosniff` forces browsers to adhere strictly to served MIME types, neutralizing MIME-spoofing attacks.
- **Referrer Privacy**: `Referrer-Policy: strict-origin-when-cross-origin` restricts full URL leakage when navigating to external domains.

### 5. Subresource Integrity (SRI) & CDN Asset Safety
- All external CDN stylesheets and scripts (Bootstrap 5, Bootstrap Icons, Google Fonts, AOS) utilize HTTPS and Subresource Integrity where supported.

---

## Recommended Deployment Security Headers (Netlify / Vercel / Cloudflare)
If deploying via Cloudflare, Netlify, or Vercel, include the following `_headers` configuration file:

```http
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  X-XSS-Protection: 1; mode=block
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
```
