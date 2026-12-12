const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const sectionGroups = {
  about: 'about',
  experience: 'experience',
  'research-interests': 'research',
  publications: 'research',
  education: 'research',
  projects: 'projects',
  skills: 'projects',
  certifications: 'credentials',
  languages: 'credentials',
  datasets: 'datasets',
  teaching: 'teaching',
  opportunities: 'opportunities',
  contact: 'contact'
};

const sections = Object.entries(sectionGroups).map(([id, group]) => {
  const section = document.getElementById(id);
  if (!section) throw new Error(`Missing scroll-spy section: ${id}`);
  return {id, group, section};
});

const headerLinks = [...document.querySelectorAll('#links [data-nav-group]')];
const sectionDots = [...document.querySelectorAll('#section-dots [data-nav-group]')];
const hero = document.querySelector('.hero');
let scrollSpyPaused = false;
let resumeScrollSpyTimer;
let activeScrollEndHandler;
let scrollSpy;

const isHeroInView = () => window.scrollY < hero.offsetHeight - 100;

const clearActiveGroup = () => {
  [...headerLinks, ...sectionDots].forEach(link => {
    link.classList.remove('active');
    link.removeAttribute('aria-current');
  });
};

const setActiveGroup = group => {
  if (isHeroInView()) {
    clearActiveGroup();
    return;
  }
  headerLinks.forEach(link => {
    const active = link.dataset.navGroup === group;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  sectionDots.forEach(dot => {
    const active = dot.dataset.navGroup === group;
    dot.classList.toggle('active', active);
    if (active) dot.setAttribute('aria-current', 'location');
    else dot.removeAttribute('aria-current');
  });
};

clearActiveGroup();
window.addEventListener('scroll', () => {
  if (isHeroInView()) clearActiveGroup();
}, {passive: true});
window.addEventListener('resize', () => {
  if (isHeroInView()) clearActiveGroup();
}, {passive: true});

const nearestSectionAtCenter = candidates => {
  const center = window.innerHeight / 2;
  return candidates
    .map(item => {
      const rect = item.section.getBoundingClientRect();
      const distance = rect.top <= center && rect.bottom >= center
        ? 0
        : Math.min(Math.abs(rect.top - center), Math.abs(rect.bottom - center));
      return {...item, distance};
    })
    .sort((a, b) => a.distance - b.distance)[0];
};

const resumeScrollSpy = () => {
  if (!scrollSpyPaused) return;
  scrollSpyPaused = false;
  window.clearTimeout(resumeScrollSpyTimer);
  if (activeScrollEndHandler) {
    window.removeEventListener('scrollend', activeScrollEndHandler);
    activeScrollEndHandler = null;
  }
  const current = nearestSectionAtCenter(sections);
  if (current) setActiveGroup(current.group);
};

const pauseScrollSpy = () => {
  scrollSpyPaused = true;
  window.clearTimeout(resumeScrollSpyTimer);
  if (activeScrollEndHandler) window.removeEventListener('scrollend', activeScrollEndHandler);
  activeScrollEndHandler = resumeScrollSpy;
  window.addEventListener('scrollend', activeScrollEndHandler, {once: true});
  resumeScrollSpyTimer = window.setTimeout(resumeScrollSpy, 700);
};

headerLinks.forEach(link => {
  link.addEventListener('click', event => {
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    pauseScrollSpy();
    if (window.location.hash !== link.hash) history.pushState(null, '', link.hash);
    target.scrollIntoView({behavior: reducedMotion ? 'auto' : 'smooth', block: 'start'});
    link.blur();
  });
});

if ('IntersectionObserver' in window) {
  const visible = new Set();
  scrollSpy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const item = sections.find(candidate => candidate.section === entry.target);
      if (!item) return;
      if (entry.isIntersecting) visible.add(item);
      else visible.delete(item);
    });
    if (scrollSpyPaused) return;
    const current = nearestSectionAtCenter([...visible]);
    if (current) setActiveGroup(current.group);
  }, {rootMargin: '-45% 0px -50% 0px'});
  sections.forEach(item => scrollSpy.observe(item.section));
} else {
  const updateScrollSpy = () => {
    if (scrollSpyPaused) return;
    const current = nearestSectionAtCenter(sections);
    if (current) setActiveGroup(current.group);
  };
  window.addEventListener('scroll', updateScrollSpy, {passive: true});
  updateScrollSpy();
}

const focusCards = [...document.querySelectorAll('.r-card[data-focus]')];
const focusPill = document.getElementById('focus-pill');
const focusPillLabel = document.getElementById('focus-pill-label');
const focusPillClear = document.getElementById('focus-pill-clear');
const focusLabels = {
  cybersecurity: 'Cybersecurity',
  'data-science': 'Data science',
  'artificial-intelligence': 'Artificial intelligence',
  'cs-education': 'CS education'
};
const clearResearchFocus = () => {
  delete document.body.dataset.focus;
  focusPill.hidden = true;
  focusCards.forEach(card => card.setAttribute('aria-pressed', 'false'));
};

focusPillClear.addEventListener('click', clearResearchFocus);

focusCards.forEach(card => {
  card.addEventListener('click', () => {
    if (document.body.dataset.focus === card.dataset.focus) {
      clearResearchFocus();
      return;
    }
    document.body.dataset.focus = card.dataset.focus;
    focusPillLabel.textContent = `Showing: ${focusLabels[card.dataset.focus] || card.dataset.focus}`;
    focusPill.hidden = false;
    focusCards.forEach(item => item.setAttribute('aria-pressed', String(item === card)));
  });
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      card.click();
    }
  });
});

const dialog = document.getElementById('command-palette');
const openButton = document.getElementById('command-open');
const queryInput = document.getElementById('command-query');
const results = document.getElementById('command-results');
const shortcutLabel = /mac/i.test(navigator.userAgentData?.platform || navigator.platform || '') ? '⌘K' : 'Ctrl K';
openButton.textContent = shortcutLabel;
openButton.setAttribute('aria-label', `Open command palette (${shortcutLabel})`);
openButton.setAttribute('aria-keyshortcuts', shortcutLabel === '⌘K' ? 'Meta+K' : 'Control+K');
document.getElementById('command-shortcut').textContent = shortcutLabel;
let resultItems = [];
let resultData = [];
let selectedIndex = 0;
let returnFocus = openButton;
let pendingFocusTarget = null;

const paletteItems = () => {
  const items = sections.map(({id, section}) => ({
    label: section.querySelector('h2')?.textContent.trim() || id,
    hint: `#${id}`,
    kind: 'Section',
    target: section
  }));
  document.querySelectorAll('#projects .project').forEach(project => {
    items.push({
      label: project.querySelector('h3')?.textContent.trim() || 'Featured project',
      hint: 'Featured work · Purple Team SOC Lab · Splunk SIEM',
      kind: 'Project',
      target: project
    });
  });
  document.querySelectorAll('#certs .cert').forEach(cert => {
    items.push({
      label: cert.querySelector('h3')?.textContent.trim() || 'Certification',
      hint: cert.querySelector('p')?.textContent.trim() || 'Credential',
      kind: 'Credential',
      target: cert
    });
  });
  document.querySelectorAll('#skills .skill-tool, #skills .skill-practice').forEach(skill => {
    items.push({
      label: skill.querySelector('.skill-name, .skill-practice-name')?.textContent.trim() || 'Skill',
      hint: skill.querySelector('.skill-tooltip')?.textContent.replace(/^Used in:\s*/, '') || 'Technical skill',
      kind: 'Skill',
      target: skill
    });
  });
  document.querySelectorAll('#publications .pub').forEach(publication => {
    items.push({
      label: publication.querySelector('h3')?.textContent.trim() || 'Publication',
      hint: `${publication.querySelector('.kind')?.textContent.trim() || 'Publication'} · ${publication.querySelector('.yr')?.textContent.trim() || ''}`,
      kind: 'Publication',
      target: publication
    });
  });
  (window.SITE?.datasets || []).forEach(dataset => {
    items.push({
      label: dataset.dataset,
      hint: `${dataset.category} · ${Number(dataset.citations).toLocaleString('en-US')} citations`,
      kind: 'Dataset',
      dataset: dataset.dataset
    });
  });
  return items;
};

const fuzzyScore = (query, text) => {
  const normalizedQuery = query.toLocaleLowerCase('en-US').trim();
  const normalizedText = text.toLocaleLowerCase('en-US');
  if (!normalizedQuery) return 0;
  const tokens = normalizedQuery.split(/\s+/);
  let score = 0;
  for (const token of tokens) {
    const directIndex = normalizedText.indexOf(token);
    if (directIndex !== -1) {
      score += directIndex + (directIndex === 0 ? 0 : 1);
      continue;
    }
    let cursor = 0;
    let gaps = 0;
    for (const character of token) {
      const found = normalizedText.indexOf(character, cursor);
      if (found === -1) return Number.POSITIVE_INFINITY;
      gaps += found - cursor;
      cursor = found + 1;
    }
    score += 30 + gaps;
  }
  return score;
};

const setSelectedResult = index => {
  selectedIndex = Math.max(0, Math.min(index, resultItems.length - 1));
  resultItems.forEach((item, itemIndex) => {
    const selected = itemIndex === selectedIndex;
    item.setAttribute('aria-selected', String(selected));
    if (selected) {
      queryInput.setAttribute('aria-activedescendant', item.id);
      item.scrollIntoView({block: 'nearest'});
    }
  });
};

const renderPaletteResults = () => {
  const query = queryInput.value;
  const allItems = paletteItems();
  const ranked = allItems
    .map((item, originalIndex) => {
      const labelScore = fuzzyScore(query, item.label);
      const hintScore = fuzzyScore(query, item.hint);
      const combinedScore = fuzzyScore(query, `${item.label} ${item.hint} ${item.kind}`);
      const weightedHintScore = item.kind === 'Project' ? hintScore * 0.1 : hintScore + 10;
      return {item, originalIndex, score: Math.min(labelScore, weightedHintScore, combinedScore)};
    })
    .filter(result => Number.isFinite(result.score))
    .sort((a, b) => a.score - b.score || a.originalIndex - b.originalIndex)
    .slice(0, 24);

  results.replaceChildren();
  queryInput.removeAttribute('aria-activedescendant');
  if (!ranked.length) {
    const empty = document.createElement('p');
    empty.className = 'command-empty';
    empty.textContent = 'No matching sections or content.';
    empty.setAttribute('role', 'status');
    results.append(empty);
    resultItems = [];
    resultData = [];
    selectedIndex = 0;
    return;
  }

  const fragment = document.createDocumentFragment();
  resultData = ranked.map(({item}) => item);
  resultItems = ranked.map(({item}, index) => {
    const option = document.createElement('button');
    option.type = 'button';
    option.className = 'command-option';
    option.id = `command-result-${index}`;
    option.setAttribute('role', 'option');
    option.setAttribute('aria-selected', 'false');
    const label = document.createElement('b');
    label.textContent = item.label;
    const hint = document.createElement('small');
    hint.textContent = item.hint;
    const kind = document.createElement('span');
    kind.className = 'command-kind';
    kind.textContent = item.kind;
    option.append(label, hint, kind);
    option.addEventListener('click', () => chooseItem(item));
    fragment.append(option);
    return option;
  });
  results.append(fragment);
  setSelectedResult(0);
};

const focusAndScroll = target => {
  if (!target?.isConnected) return;
  const focusTarget = target.matches('section') ? target.querySelector('h2') || target : target;
  if (focusTarget instanceof HTMLElement && !focusTarget.hasAttribute('tabindex')) {
    focusTarget.tabIndex = -1;
  }
  target.scrollIntoView({behavior: reducedMotion ? 'auto' : 'smooth', block: 'start'});
  focusTarget.focus({preventScroll: true});
};

function chooseItem(item) {
  if (item.kind === 'Dataset') {
    const allButton = document.querySelector('#dataset-filters [data-category=""]');
    allButton?.click();
    const datasetQuery = document.getElementById('ds-q');
    datasetQuery.value = item.dataset;
    datasetQuery.dispatchEvent(new Event('input', {bubbles: true}));
    pendingFocusTarget = [...document.querySelectorAll('#ds-grid [data-dataset-name]')]
      .find(card => card.dataset.datasetName === item.dataset);
  } else if (item.kind === 'Credential') {
    document.querySelector('.issuers .iss[data-f="all"]')?.click();
    pendingFocusTarget = item.target;
  } else {
    pendingFocusTarget = item.target;
  }
  dialog.close();
}

const openPalette = opener => {
  if (dialog.open) return;
  returnFocus = opener instanceof HTMLElement ? opener : openButton;
  queryInput.value = '';
  renderPaletteResults();
  dialog.showModal();
  queryInput.focus();
};

openButton.addEventListener('click', () => openPalette(openButton));
document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    openPalette(document.activeElement);
  } else if (event.key === 'Escape') {
    if (dialog.open) {
      event.preventDefault();
      dialog.close();
    } else if (document.body.dataset.focus) {
      clearResearchFocus();
    }
  }
});

queryInput.addEventListener('input', renderPaletteResults);
queryInput.addEventListener('keydown', event => {
  if (event.key === 'ArrowDown' && resultItems.length) {
    event.preventDefault();
    setSelectedResult(selectedIndex + 1);
  } else if (event.key === 'ArrowUp' && resultItems.length) {
    event.preventDefault();
    setSelectedResult(selectedIndex - 1);
  } else if (event.key === 'Home' && resultItems.length) {
    event.preventDefault();
    setSelectedResult(0);
  } else if (event.key === 'End' && resultItems.length) {
    event.preventDefault();
    setSelectedResult(resultItems.length - 1);
  } else if (event.key === 'Enter' && resultItems.length) {
    event.preventDefault();
    if (resultData[selectedIndex]) chooseItem(resultData[selectedIndex]);
  }
});

dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  if (pendingFocusTarget) {
    const target = pendingFocusTarget;
    pendingFocusTarget = null;
    requestAnimationFrame(() => focusAndScroll(target));
  } else if (returnFocus?.isConnected) {
    returnFocus.focus();
  }
});
