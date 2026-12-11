# Angelika Santiago’s portfolio

A single-page portfolio built with React, Vite and Tailwind CSS. The legacy Bootstrap/PHP site is kept in `legacy/` as a reference and is not included in the production bundle. There is no React Router because the site has one page.

## Requirements

- Node.js 22.12 or newer
- PHP 8.1 or newer
- Composer

## Run locally

Install the JavaScript and PHP dependencies and generate responsive images:

```sh
npm ci
composer install
npm run optimize:images
```

In one terminal, start PHP’s development server from the project root:

```sh
php -S 127.0.0.1:8000 -t public
```

In a second terminal, start Vite:

```sh
npm run dev
```

Open the address printed by Vite. Its development proxy forwards `/forms/contact.php` to PHP.

## Contact delivery and spam controls

The PHP endpoint uses PHPMailer over authenticated SMTP. Configure these variables in the PHP process/hosting environment:

| Variable | Purpose |
| --- | --- |
| `PORTFOLIO_CONTACT_EMAIL` | Recipient inbox |
| `SMTP_HOST` | SMTP server hostname |
| `SMTP_PORT` | SMTP port (usually 587 for TLS or 465 for SSL) |
| `SMTP_ENCRYPTION` | `tls` or `ssl` |
| `SMTP_USERNAME` | SMTP username |
| `SMTP_PASSWORD` | SMTP password or provider app password |
| `SMTP_FROM_EMAIL` | Verified sender address |

Never put SMTP credentials in frontend `VITE_` variables or commit them. `.env.example` lists the variable names but PHP does not load it automatically.

The form includes a honeypot, a minimum completion time, server-side validation, and file-backed throttling (up to 5 submissions per client address and 100 total per hour). The limiter stores a SHA-256 hash of the remote address, not the address itself, under the system temporary directory. PHP must be able to write there. Visitors sharing a public IP share its limit.

## Project structure

```text
portfolio/
├── composer.json
├── index.html
├── package.json
├── scripts/optimize-images.mjs
├── public/
│   ├── forms/contact.php
│   ├── fonts/
│   └── images/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── styles.css
│   ├── icons.css
│   ├── components/
│   ├── data/
│   └── hooks/
└── legacy/                 # Original Bootstrap page and assets
```

Page sections are React components under `src/components/`. Projects, services and social links live in `src/data/projects.js`; work history is in `src/data/experience.js`. Add project technologies and outcomes in the `details` object; empty fields are intentionally not shown until you provide them. The original images remain as fallbacks in `public/images/`; optimized AVIF/WebP variants are generated under `public/images/optimized/`.

## Build and deploy

```sh
npm run optimize:images
npm run build
npm run preview
composer install --no-dev --optimize-autoloader
```

Deploy `dist/` as the web document root on a PHP-enabled host, with Composer’s `vendor/` directory alongside the project root so the endpoint can load `vendor/autoload.php`. Configure the SMTP environment variables on that host. `npm run preview` serves static files only; it does not execute PHP. A default static-only Netlify or Vercel deployment will need a separately hosted PHP endpoint or a different email-delivery option.
