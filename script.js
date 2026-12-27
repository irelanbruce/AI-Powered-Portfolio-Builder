(() => {
  const year = document.getElementById('year');
  const grid = document.getElementById('project-grid');

  if (year) year.textContent = String(new Date().getFullYear());
  if (!grid) return;

  const statusClass = (status) => {
    if (/developed and tested|implemented/i.test(status)) return 'status-developed';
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
    const { number, title, description, status } = project;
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

    const summary = document.createElement('p');
    summary.className = 'project-description';
    summary.textContent = description;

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

    card.append(meta, heading, summary, bottom);
    return card;
  };

  fetch('projects.json')
    .then((response) => {
      if (!response.ok) throw new Error('Project catalog request failed.');
      return response.json();
    })
    .then((projects) => {
      if (!Array.isArray(projects)) throw new Error('Project catalog must be a list.');
      const cards = projects.map(renderProject).filter(Boolean);
      if (cards.length === 0) throw new Error('Project catalog contains no valid entries.');
      grid.replaceChildren(...cards);
    })
    .catch(() => {
      const message = document.createElement('p');
      message.className = 'load-message';
      message.textContent = 'Project information is temporarily unavailable. Please try again later.';
      grid.replaceChildren(message);
    })
    .finally(() => grid.setAttribute('aria-busy', 'false'));
})();