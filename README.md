# TL-Trans

TL-Trans is a multilingual transport-services website for an Estonian logistics company. It presents the company, services, vehicle gallery, contact details, and quote-request flow in Estonian, English, Finnish, and Russian.

## Highlights

- Responsive React website built with Vite and Tailwind CSS
- Client-side routing for the main pages
- Accessible desktop and mobile navigation
- Language switching with a keyboard-accessible menu
- Interactive vehicle gallery with keyboard controls and wraparound navigation
- Quote-request form connected to EmailJS
- Automated end-to-end coverage with Playwright across Chromium, Firefox, and WebKit

## Tech stack

- React 18
- Vite
- Tailwind CSS
- React Router
- i18next / react-i18next
- EmailJS
- Playwright Test

## Getting started

### Requirements

- Node.js 20 or newer
- npm

### Install

```bash
npm install
```

Create a local `.env` file from `.env.example` and add the EmailJS values used by the quote form:

```bash
copy .env.example .env
```

Never commit `.env` or real credentials. Environment files are ignored by Git.

### Run locally

```bash
npm run dev
```

The development site is available at `http://localhost:5173`.

### Build and preview

```bash
npm run build
npm run preview
```

## Automated testing

The Playwright suite covers the main visitor journeys:

- Homepage content, branding, video behavior, and calls to action
- Desktop and mobile navigation
- Direct route access and active-page state
- Language selection, switching, keyboard behavior, and mobile navigation
- Contact links, map embed, quote-form fields, and FAQ interaction
- Gallery thumbnails, keyboard navigation, active state, and wraparound behavior
- Responsive behavior at six viewport sizes
- Required quote-form fields

Run the full suite with:

```bash
npx playwright test
```

The suite currently runs **78 tests** across Chromium, Firefox, and WebKit.

To open the HTML report after a test run:

```bash
npx playwright show-report
```

## Available routes

| Page | Route |
| --- | --- |
| Home | `/` |
| Services | `/teenused` |
| Quote request | `/hinnaparing` |
| Contact | `/kontakt` |
| About | `/meist` |
| Gallery | `/galerii` |

## Project structure

```text
src/
  components/       Shared layout and UI components
  constants/        Navigation and translation content
  contexts/         Language state
  pages/            Route-level page components
tests/              Playwright end-to-end tests
public/             Static assets
```

## Environment variables

The quote form uses these Vite environment variables:

| Variable | Purpose |
| --- | --- |
| `VITE_EMAILJS_SERVICE_ID` | EmailJS service identifier |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS template identifier |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS public browser key |

## Quality notes

The project includes ESLint and a cross-browser Playwright suite. Tests use accessible roles, labels, names, and stable form contracts where possible so that failures represent user-visible regressions rather than styling changes.
