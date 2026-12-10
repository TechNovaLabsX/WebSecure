# WebSecure

## Live app and project guide

- [Open the published Vercel app](https://websecure-beige.vercel.app/)
- [Download the Word project report](./docs/project-report.docx?raw=true)


A defensive checklist for HTTP response headers you already possess. Paste only headers for a site you own or are authorized to review. No request is issued by the app. It checks five common protective settings, reports potential follow-up, and excludes cookie and authorization fields from its checks. It does not establish that a site is secure, evaluate all policy syntax, or perform scanning.

Run `python3 -m http.server 8000` in this folder, then open `http://localhost:8000/`. Select **Load fictional example**, then **Review headers**. The sample is expected to show four protective values; HSTS needs review. Review suggestions before changing production infrastructure; suitability depends on deployment context.

Files: `index.html` (interface), `style.css` (layout), `script.js` (local checks). Refresh to clear pasted data.

Browser test: install Python Playwright and Chromium, then run `python3 test_browser.py`. For a custom browser binary, set `CHROMIUM_PATH`. The test uses fictional inputs, verifies actual output, and asserts no external requests.
