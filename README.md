# Bruce Irelan — AI Automation Portfolio

A responsive, static portfolio for Bruce Irelan, presenting practical AI exploration through the lens of 33 years in financial services, technology risk and governance, executive reporting supporting 13 CIOs, business analysis, and process improvement.

## Business problem

Organizations need to distinguish useful AI opportunities from automation claims that are premature, unsafe, or disconnected from real business processes. This portfolio demonstrates a business-first, risk-aware approach: describe the problem, show the evidence and current state, and make clear where a tool recommends an action versus actually executing it.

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

## Planned deployment architecture

Deployment is not configured or performed. After reviewing the content and approving publication, the intended low-cost architecture is a public GitHub repository owned by `irelanbruce`, served as a static site by GitHub Pages over HTTPS. A project repository can publish from its main branch or a dedicated Pages workflow; a custom domain and CI workflow are optional future decisions. No repository has been published and no deployment has been triggered as part of this work.

## Current limitations

- The site has not been deployed or tested in a live GitHub Pages environment.
- Browser-level visual, mobile-device, screen-reader, and accessibility audits have not been performed here.
- The portfolio builder itself is still in development; automated publishing and further quality checks are not implemented.
- The Technology Risk Advisor and Request Classification & Routing projects are planned concepts only.
- The Business Process Analyzer recommends automation; it does not execute the proposed workflow.
- Contact is through GitHub because no email address or contact form was provided.
- Project descriptions are supplied locally in JSON and need human review when their evidence or status changes.