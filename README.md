# Green Mate

AI-powered storm resilience UI for community solar systems.

## Overview

Green Mate is a static frontend demo designed to show a three-phase storm workflow:

- Before storm: local risk analysis and preparation guidance
- During storm: battery-backup mode and support-point visibility
- After storm: AI damage triage and repair prioritization

## Stack

- HTML
- CSS
- Vanilla JavaScript
- Chart.js via CDN

## Project Structure

```text
.
├── app.js
├── favicon.svg
├── index.html
├── og-cover.svg
├── robots.txt
├── site.webmanifest
├── style.css
└── vercel.json
```

## Local Preview

This project is a static site, so you can preview it with any static server.

Examples:

```bash
python -m http.server 3000
```

Then open `http://localhost:3000`.

## Deploy To Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, click `Add New Project`.
3. Import the GitHub repository.
4. Leave the project as a static deployment.
5. Deploy.

No build step is required for this version.

## Notes

- The UI is optimized as a showcase/demo frontend.
- Social preview metadata is included through `og-cover.svg`.
- `vercel.json` adds clean deployment settings and basic security headers.
