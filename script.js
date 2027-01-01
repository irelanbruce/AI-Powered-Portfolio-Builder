(() => {
  const year = document.getElementById('year');
  const featuredGrid = document.getElementById('featured-project-grid');
  const futureGrid = document.getElementById('future-project-grid');

  if (year) year.textContent = String(new Date().getFullYear());
  if (!featuredGrid || !futureGrid) return;

  document.querySelectorAll('.transformation-explore').forEach((link) => {
    link.addEventListener('click', (event) => {
      const target = document.querySelector(link.hash);
      if (!target) return;
      event.preventDefault();
      const details = target.querySelector('.employer-card');
      if (details) details.open = true;
      const story = details?.querySelector('.employer-story');
      (story || target).scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      if (details) details.querySelector('.employer-summary')?.focus({ preventScroll: true });
    });
  });

  const statusClass = (status) => {
    if (/working toolkit|working prototype|developed and tested|implemented/i.test(status)) return 'status-developed';
    if (/in development/i.test(status)) return 'status-progress';
    return 'status-planned';
  };

  const safeProjectUrl = (value) => {
    if (typeof value !== 'string' || value.length === 0) return null;
    try {
      const url = new URL(value, window.location.href);
      return url.protocol === 'https:' ? url.href : null;
    } catch {
      return null;
    }
  };

  const renderProject = (project) => {
    if (!project || typeof project !== 'object') return null;
    const { number, title, subtitle, description, businessValue, status } = project;
    if (![number, title, description, status].every((value) => typeof value === 'string')) return null;

    const card = document.createElement('article');
    card.className = 'project-card';

    const meta = document.createElement('div');
    meta.className = 'project-meta';

    const projectNumber = document.createElement('span');
    projectNumber.className = 'project-number';
    projectNumber.textContent = `PROJECT ${number}`;

    const category = document.createElement('span');
    category.className = 'project-category';
    category.textContent = 'AI INITIATIVE';
    meta.append(projectNumber, category);

    const heading = document.createElement('h3');
    heading.textContent = title;

    if (typeof subtitle === 'string' && subtitle.length > 0) {
      const subtitleElement = document.createElement('p');
      subtitleElement.className = 'project-subtitle';
      subtitleElement.textContent = subtitle;
      card.append(heading, subtitleElement);
    } else {
      card.append(heading);
    }

    const summary = document.createElement('p');
    summary.className = 'project-description';
    summary.textContent = description;

    if (typeof businessValue === 'string' && businessValue.length > 0) {
      const value = document.createElement('p');
      value.className = 'project-business-value';
      value.textContent = businessValue;
      card.append(summary, value);
    } else {
      card.append(summary);
    }

    const bottom = document.createElement('div');
    bottom.className = 'project-bottom';

    const statusLabel = document.createElement('span');
    statusLabel.className = `project-status ${statusClass(status)}`;
    const indicator = document.createElement('span');
    indicator.className = 'status-indicator';
    indicator.setAttribute('aria-hidden', 'true');
    statusLabel.append(indicator, document.createTextNode(status));
    bottom.append(statusLabel);

    const url = safeProjectUrl(project.url);
    if (url) {
      const link = document.createElement('a');
      link.className = 'project-link';
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = typeof project.linkText === 'string' ? project.linkText : 'View project ↗';
      bottom.append(link);
    }

    const caseStudyUrl = safeProjectUrl(project.caseStudyUrl);
    if (caseStudyUrl) {
      const link = document.createElement('a');
      link.className = 'project-link';
      link.href = caseStudyUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = typeof project.caseStudyLinkText === 'string' ? project.caseStudyLinkText : 'View Case Study ↗';
      bottom.append(link);
    }

    const liveDemoUrl = safeProjectUrl(project.liveDemoUrl);
    if (liveDemoUrl) {
      const link = document.createElement('a');
      link.className = 'button button-outline';
      link.href = liveDemoUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = typeof project.liveDemoLinkText === 'string' ? project.liveDemoLinkText : 'Launch Live AI Demo ↗';
      bottom.append(link);
    }

    card.append(bottom);
    return card;
  };

  fetch('projects.json')
    .then((response) => {
      if (!response.ok) throw new Error('Project catalog request failed.');
      return response.json();
    })
    .then((projects) => {
      if (!Array.isArray(projects)) throw new Error('Project catalog must be a list.');
      const featuredNumbers = new Set(['01', '09', '10']);
      const futureNumbers = new Set(['02', '03', '04', '05', '06', '07', '08']);
      const featuredCards = projects
        .filter((project) => project && (featuredNumbers.has(project.number) || project.classification === 'Featured Projects'))
        .map(renderProject)
        .filter(Boolean);
      const futureCards = projects
        .filter((project) => project && futureNumbers.has(project.number) && project.classification !== 'Featured Projects')
        .map(renderProject)
        .filter(Boolean);
      if (featuredCards.length !== 4 || futureCards.length !== 6) {
        throw new Error('Project catalog does not contain the expected featured and future initiatives.');
      }
      featuredGrid.replaceChildren(...featuredCards);
      futureGrid.replaceChildren(...futureCards);
    })
    .catch(() => {
      const message = document.createElement('p');
      message.className = 'load-message';
      message.textContent = 'Project information is temporarily unavailable. Please try again later.';
      featuredGrid.replaceChildren(message);
      futureGrid.replaceChildren(message);
    })
    .finally(() => {
      featuredGrid.setAttribute('aria-busy', 'false');
      futureGrid.setAttribute('aria-busy', 'false');
    });
})();