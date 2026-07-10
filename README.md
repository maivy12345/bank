# Business Bank Account — Unified Setup Flow (Prototype)

Static HTML/CSS/JS prototype for the optimized "Setup Now" flow for the bank
account service, based on:

- `order-services?action=step1` (existing company formation flow)
- `services/business-accounts` and `lp/global-banking-solutions` (currently
  two separate lead-gen entry points for bank accounts)
- DNBC Net Banking 2025 Figma onboarding design (the actual self-service
  wizard DNBC already built, but which the marketing site doesn't expose)

## Problem

The bank account "Setup Now" journey was fragmented across three disconnected
entry points, each dropping the user into a different lead-capture form
instead of a guided, self-service flow — unlike company formation, which has
a clear 3-step wizard.

## What this prototype does

- `index.html` — Step 1 service selection, with **Business Bank Account**
  added as a first-class option alongside company jurisdictions.
- `bank-setup.html` — a single unified onboarding wizard modeled directly on
  the DNBC Figma design: Get started (country, with an unsupported-country
  fallback to a WhatsApp advisor) → Business profile → Business owners & ID
  verification (incl. QR-to-mobile handoff) → Business details & documents
  (Company/Partnership branching) → Review → Submit.
- `assets/style.css`, `assets/wizard.js` — shared styling and step
  navigation/validation/review logic.

## Running locally

Static files, no build step. Serve the folder with any static file server
and open `index.html`, e.g.:

```
npx serve .
```
