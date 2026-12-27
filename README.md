# Bruce Irelan — AI Automation Portfolio

A responsive, static portfolio for Bruce Irelan, presenting professional direction in AI transformation leadership through 33 years of financial-services experience, technology risk and governance, executive reporting supporting 13 CIOs, and financial planning across 11 Wells Fargo business lines.

## Business problem

Organizations need to distinguish useful AI opportunities from automation claims that are premature, unsafe, or disconnected from real business processes. This portfolio demonstrates a business-first, risk-aware approach: describe the problem, show the evidence and current state, and make clear where a tool recommends an action versus actually executing it.

## Professional positioning

The portfolio positions Bruce Irelan for Director- and VP-level opportunities in AI strategy and business transformation. It presents AI transformation leadership as his professional direction, supported by established experience in technology risk, governance, business analysis, process improvement, executive reporting, program delivery, and stakeholder coordination. It does not claim that he previously held a formal AI Transformation executive position.

His master's degree was completed in May 2026. Practical AI tools include Microsoft Copilot, Copilot Studio, GitHub Copilot, Python, and GitHub Actions.

## AI-assisted development approach

AI tools can accelerate drafting, design iteration, and implementation. They do not establish that a workflow is safe, effective, or operational. Project descriptions and statuses are maintained as explicit data in `projects.json` and should be checked against evidence before publishing. The AI Business Process Analyzer is an advisory agent developed and tested in Copilot Studio; it recommends automation and does not execute the proposed business workflow. Planned projects are labeled as planned, not as deployed solutions.

## Technology architecture

- **HTML:** semantic, static page sections and navigation in `index.html`.
- **CSS:** responsive visual system, layouts, focus states, and reduced-motion support in `styles.css`.
- **JavaScript:** loads and renders project cards from `projects.json` in `script.js`.
- **Hosting target:** GitHub Pages can serve the static files without a server-side runtime, build step, paid service, or third-party package.
- **External services:** none are required to render the website. Project and profile links point to GitHub. No analytics, forms, or tracking are included.

Project content is inserted as text rather than HTML. Optional project links are limited to HTTPS URLs. The page uses a skip link, landmarks, headings, visible keyboard focus, meaningful labels, and reduced-motion preferences.

## Website functionality

- Responsive portfolio homepage with professional summary and experience highlights.
- About, AI automation projects, technical capabilities, certifications, and contact sections.
- Four project cards loaded from `projects.json`, with status labels and optional case-study links.
- GitHub profile links for contact and project discovery. No email address was supplied, so the website does not invent one.
- Current year is set in the browser; project data failures display a clear fallback message.

## Local testing

Use a local static HTTP server so the browser can load `projects.json` (opening `index.html` as a `file://` URL may block `fetch`). From this directory in PowerShell, run:

```powershell
py -m http.server 8000
```

If the Python launcher is unavailable, use `python -m http.server 8000`. Then open `http://localhost:8000` in a browser. Stop the server with Ctrl+C.

Before a change is considered ready, check that:

1. `projects.json` parses and all four cards display with accurate statuses.
2. The page works at desktop and narrow mobile widths, and navigation and links are keyboard-accessible.
3. The browser console has no errors; test the project-loading fallback by temporarily making `projects.json` unavailable.
4. No confidential employer information, credentials, or personal contact details have been added without approval.

## Automated deployment architecture

`.github/workflows/deploy.yml` publishes the static site to GitHub Pages after changes are pushed to `main`. The workflow creates `site-dist` and copies only `index.html`, `styles.css`, `script.js`, and `projects.json` into it. It checks that the source and staged files exist, rejects source symlinks, verifies the staged directory contains exactly those four files, checks JavaScript syntax with Node.js, and parses the project catalog as JSON. There is no separate build step or package dependency. The Pages artifact action uploads only `site-dist`; the root `.gitignore` keeps this generated directory out of normal Git additions.

The workflow grants read-only repository contents access to validation and grants Pages write and OIDC token permissions only to the deployment job. To enable publishing, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**, then merge the workflow into `main`. A push to `main` will validate, stage, and deploy the allowlisted site. Deployment is not triggered as part of preparing this workflow.

## Current limitations

- Live GitHub Pages deployment should be monitored after each future change.
- Browser-level visual, mobile-device, screen-reader, and accessibility audits remain to be expanded.
- The Technology Risk Advisor and Request Classification & Routing projects are planned concepts only.
- The Business Process Analyzer recommends automation; it does not execute the proposed workflow.
- Contact is through GitHub because no email address or contact form was provided.
- Project descriptions are supplied locally in JSON and need human review when their evidence or status changes.