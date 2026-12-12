const required = selector => {
  const element = document.querySelector(selector);
  if (!element) throw new Error(`Missing Phase 2 element: ${selector}`);
  return element;
};

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const skillTools = {
  security: ['Suricata', 'Splunk', 'FortiGate', 'Shuffle SOAR', 'Cowrie', 'Kali Linux', 'Nmap', 'Burp Suite', 'Wireshark'],
  practice: ['MITRE ATT&CK', 'Detection engineering', 'Penetration testing', 'Incident response', 'Vulnerability scanning', 'Threat hunting', 'Digital forensics'],
  programming: ['Python', 'Bash', 'C/C++', 'Java', 'SQL'],
  platforms: ['Ubuntu / Linux', 'Git', 'Docker', 'scikit-learn', 'pandas', 'PyTorch']
};

const toolUsage = {
  'Suricata': 'Purple Team SOC Lab · Information Security',
  'Splunk': 'Purple Team SOC Lab · SIEM Hands-On Guide',
  'FortiGate': 'Purple Team SOC Lab · Information Security',
  'Shuffle SOAR': 'Purple Team SOC Lab · Incident Response',
  'Cowrie': 'Purple Team SOC Lab · Honeypot lab',
  'Kali Linux': 'Purple Team SOC Lab · Ethical Hacking with Kali Linux',
  'Nmap': 'Ethical Hacking · Network Security',
  'Burp Suite': 'Web App Pentesting · Ethical Hacking',
  'Wireshark': 'Information Security · Network Security',
  'MITRE ATT&CK': 'Threat Hunting · Incident Response',
  'Detection engineering': 'Purple Team SOC Lab · Information Security',
  'Penetration testing': 'Ethical Hacking · Penetration Testing',
  'Incident response': 'Purple Team SOC Lab · Incident Response',
  'Vulnerability scanning': 'Information Security · Ethical Hacking',
  'Threat hunting': 'Threat Hunting · MITRE ATT&CK',
  'Digital forensics': 'Digital Forensics · Information Security',
  'Python': 'Python for Cybersecurity · Machine Learning',
  'Bash': 'Kali Linux labs · Linux security labs',
  'C/C++': 'Computer Science programming courses',
  'Java': 'Object-Oriented Programming · Computer Science teaching',
  'SQL': 'Computer Science teaching · Data workflows',
  'Ubuntu / Linux': 'Purple Team SOC Lab · Kali Linux labs',
  'Git': 'Coursework · Research projects',
  'Docker': 'SOC lab · Security tooling',
  'scikit-learn': 'Machine Learning teaching',
  'pandas': 'Machine Learning teaching · Research data',
  'PyTorch': 'Machine Learning teaching'
};

const simpleIconSlugs = {
  'Splunk': 'splunk',
  'FortiGate': 'fortinet',
  'Kali Linux': 'kalilinux',
  'Burp Suite': 'burpsuite',
  'Wireshark': 'wireshark',
  'Python': 'python',
  'Bash': 'gnubash',
  'C/C++': 'cplusplus',
  'Java': 'openjdk',
  'Ubuntu / Linux': 'ubuntu',
  'Git': 'git',
  'Docker': 'docker',
  'scikit-learn': 'scikitlearn',
  'pandas': 'pandas',
  'PyTorch': 'pytorch'
};

const lineIcons = {
  shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  radar: '<circle cx="12" cy="12" r="8"/><path d="M12 4v8l5 3M5.5 6.5l13 13"/>',
  bug: '<path d="M8 9h8v8a4 4 0 0 1-8 0zM9 5l3 3 3-3M5 11h3M16 11h3M5 16h3M16 16h3M12 8V5"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3m6 0h4"/>',
  shuffle: '<path d="M16 3h5v5M4 20 20 4M16 16l5 5v-5M4 4l5 5M14 14l2 2"/>',
  network: '<circle cx="12" cy="5" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="m11 7-5 9m7-9 5 9M7 18h10"/>',
  code: '<path d="m8 8-5 4 5 4m8-8 5 4-5 4m-2-12-4 16"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
  brain: '<path d="M12 4a3 3 0 0 0-5.8 1.2A3.5 3.5 0 0 0 5 12a3.5 3.5 0 0 0 1.2 6.8A3 3 0 0 0 12 20zM12 4a3 3 0 0 1 5.8 1.2A3.5 3.5 0 0 1 19 12a3.5 3.5 0 0 1-1.2 6.8A3 3 0 0 1 12 20zM8 9h2m4 0h2M8 15h2m4 0h2M12 4v16"/>'
};

const skillTags = {
  'Suricata': ['cybersecurity'],
  'Splunk': ['cybersecurity', 'data-science'],
  'FortiGate': ['cybersecurity'],
  'Shuffle SOAR': ['cybersecurity'],
  'Cowrie': ['cybersecurity'],
  'Kali Linux': ['cybersecurity'],
  'Nmap': ['cybersecurity'],
  'Burp Suite': ['cybersecurity'],
  'Wireshark': ['cybersecurity'],
  'MITRE ATT&CK': ['cybersecurity'],
  'Detection engineering': ['cybersecurity'],
  'Penetration testing': ['cybersecurity'],
  'Incident response': ['cybersecurity'],
  'Vulnerability scanning': ['cybersecurity'],
  'Threat hunting': ['cybersecurity'],
  'Digital forensics': ['cybersecurity'],
  'Python': ['cybersecurity', 'data-science', 'artificial-intelligence', 'cs-education'],
  'Bash': ['cybersecurity', 'cs-education'],
  'C/C++': ['cs-education'],
  'Java': ['cs-education'],
  'SQL': ['data-science', 'cs-education'],
  'Ubuntu / Linux': ['cybersecurity', 'cs-education'],
  'Git': ['cs-education'],
  'Docker': ['cybersecurity'],
  'scikit-learn': ['data-science', 'artificial-intelligence', 'cs-education'],
  'pandas': ['data-science', 'artificial-intelligence'],
  'PyTorch': ['data-science', 'artificial-intelligence']
};

const lineIconFor = name => {
  if (name === 'Suricata' || name === 'FortiGate' || name === 'Incident response') return 'shield';
  if (name === 'Nmap' || name === 'Threat hunting' || name === 'Detection engineering') return 'radar';
  if (name === 'Burp Suite' || name === 'Vulnerability scanning' || name === 'Penetration testing') return 'bug';
  if (name === 'Cowrie') return 'terminal';
  if (name === 'Shuffle SOAR') return 'shuffle';
  if (name === 'MITRE ATT&CK') return 'network';
  if (name === 'Digital forensics') return 'search';
  if (name === 'SQL') return 'database';
  if (name === 'scikit-learn' || name === 'PyTorch') return 'brain';
  return 'code';
};

const idFor = name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const lineSvg = name => {
  const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  icon.setAttribute('viewBox', '0 0 24 24');
  icon.setAttribute('fill', 'none');
  icon.setAttribute('stroke', 'currentColor');
  icon.setAttribute('stroke-width', '1.7');
  icon.setAttribute('stroke-linecap', 'round');
  icon.setAttribute('stroke-linejoin', 'round');
  icon.setAttribute('aria-hidden', 'true');
  icon.innerHTML = lineIcons[lineIconFor(name)];
  return icon;
};

const addSimpleIcon = (slug, mark, loaded) => {
  const icon = document.createElement('img');
  icon.className = 'skill-icon';
  icon.alt = '';
  icon.loading = 'lazy';
  icon.decoding = 'async';
  icon.addEventListener('load', () => {
    icon.classList.add('is-loaded');
    loaded.count += 1;
    if (loaded.count === loaded.total) mark.classList.add('has-icon');
  }, {once: true});
  icon.src = `https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/${slug}.svg`;
  mark.append(icon);
};

const renderSkill = (name, container, category) => {
  const usage = toolUsage[name];
  if (!usage) throw new Error(`Missing usage details for skill: ${name}`);

  const item = document.createElement('div');
  item.setAttribute('role', 'listitem');
  const practice = category === 'practice';

  const tile = document.createElement('div');
  tile.className = practice ? 'skill-practice' : 'skill-tool';
  tile.tabIndex = 0;
  tile.setAttribute('role', 'group');
  tile.setAttribute('aria-label', name);
  tile.dataset.tags = (skillTags[name] || []).join(' ');
  tile.setAttribute('aria-describedby', `skill-usage-${idFor(name)}`);

  const mark = document.createElement('span');
  mark.className = 'skill-mark';
  mark.setAttribute('aria-hidden', 'true');
  const fallback = document.createElement('span');
  fallback.className = 'skill-fallback';
  fallback.append(lineSvg(name));
  mark.append(fallback);
  tile.append(mark);

  const slug = simpleIconSlugs[name];
  if (slug) {
    addSimpleIcon(slug, mark, {count: 0, total: 1});
  } else if (name === 'SQL') {
    const pair = document.createElement('span');
    pair.className = 'skill-icon-pair';
    const loaded = {count: 0, total: 2};
    mark.append(pair);
    addSimpleIcon('mysql', pair, loaded);
    addSimpleIcon('postgresql', pair, loaded);
  }

  const label = document.createElement('span');
  label.className = practice ? 'skill-practice-name' : 'skill-name';
  label.textContent = name;
  tile.append(label);

  const tooltip = document.createElement('span');
  tooltip.className = practice ? 'skill-tooltip skill-practice-tooltip' : 'skill-tooltip';
  tooltip.id = `skill-usage-${idFor(name)}`;
  tooltip.setAttribute('role', 'tooltip');
  tooltip.textContent = `Used in: ${usage}`;
  tile.append(tooltip);

  item.append(tile);
  container.append(item);
};

document.querySelectorAll('[data-skill-category]').forEach(container => {
  const category = container.dataset.skillCategory;
  const names = skillTools[category];
  if (!names) throw new Error(`Unknown skill category: ${category}`);
  if (category === 'practice') container.classList.add('skill-practices');
  names.forEach(name => renderSkill(name, container, category));
});

const positionSkillTooltips = () => {
  document.querySelectorAll('.skill-tooltip').forEach(tooltip => {
    const tile = tooltip.parentElement;
    const tileRect = tile.getBoundingClientRect();
    const tooltipWidth = tooltip.getBoundingClientRect().width;
    const viewportWidth = document.documentElement.clientWidth;
    const left = Math.max(8, Math.min(
      tileRect.left + tileRect.width / 2 - tooltipWidth / 2,
      viewportWidth - tooltipWidth - 8
    ));
    tooltip.style.setProperty('--tooltip-shift-x', `${left - (tileRect.left + tileRect.width / 2)}px`);
  });
};

positionSkillTooltips();
window.addEventListener('resize', positionSkillTooltips, {passive: true});

const simulateButton = required('#simulate-attack');
const pipeline = required('.pipeline');
const stages = [...pipeline.querySelectorAll('[data-stage]')];
const simulationDot = required('.simulation-dot');
const simulationConsole = required('#simulation-console');
const simulationLines = required('#simulation-console-lines');
const simulationEmpty = required('.sim-console-empty');

if (stages.length !== 5) throw new Error(`Expected five simulation stages; found ${stages.length}.`);

const simulationEvents = [
  {at: 400, stage: 0, line: '[00:00.4] kali: nmap -sS 10.0.0.0/24'},
  {at: 1100, stage: 1, line: '[00:01.1] FortiGate: suspicious scan from 10.0.0.66'},
  {at: 1800, stage: 2, line: '[00:01.8] Suricata ALERT ET SCAN Nmap SYN'},
  {at: 2600, stage: 3, line: '[00:02.6] Splunk: correlated 3 events → severity HIGH'},
  {at: 3300, stage: 4, line: '[00:03.3] Shuffle SOAR: firewall rule added — 10.0.0.66 BLOCKED ✔'}
];

const wait = milliseconds => new Promise(resolve => window.setTimeout(resolve, milliseconds));

pipeline.addEventListener('pointerover', event => {
  if (!pipeline.classList.contains('is-running') && event.target.closest('[data-stage]')) {
    pipeline.classList.remove('tooltips-hidden');
  }
});
pipeline.addEventListener('focusin', event => {
  if (!pipeline.classList.contains('is-running') && event.target.closest('[data-stage]')) {
    pipeline.classList.remove('tooltips-hidden');
  }
});
pipeline.addEventListener('pointerleave', () => {
  if (!pipeline.classList.contains('is-running')) pipeline.classList.remove('tooltips-hidden');
});
pipeline.addEventListener('focusout', event => {
  if (!pipeline.contains(event.relatedTarget) && !pipeline.classList.contains('is-running')) {
    pipeline.classList.remove('tooltips-hidden');
  }
});

const moveSimulationDot = stage => {
  const pipelineRect = pipeline.getBoundingClientRect();
  const stageRect = stage.getBoundingClientRect();
  const top = stageRect.top - pipelineRect.top - pipeline.clientTop + stageRect.height / 2;
  simulationDot.hidden = false;
  pipeline.classList.add('is-running');
  simulationDot.style.top = `${top}px`;
};

simulateButton.addEventListener('click', async () => {
  simulateButton.disabled = true;
  simulateButton.textContent = 'Simulation running…';
  simulateButton.setAttribute('aria-label', 'Simulated attack sequence in progress');

  pipeline.classList.remove('is-running', 'is-complete');
  pipeline.classList.add('tooltips-hidden');
  pipeline.classList.add('is-running');
  stages.forEach(stage => stage.classList.remove('is-active'));
  simulationDot.hidden = true;
  simulationDot.style.removeProperty('top');
  simulationLines.replaceChildren();
  simulationConsole.classList.remove('has-output');
  simulationEmpty.hidden = false;
  const pipelineRect = pipeline.getBoundingClientRect();
  if (pipelineRect.top < 0 || pipelineRect.bottom > window.innerHeight) {
    pipeline.scrollIntoView({behavior: reducedMotion ? 'auto' : 'smooth', block: 'center'});
  }

  const startedAt = performance.now();
  for (const event of simulationEvents) {
    await wait(Math.max(0, event.at - (performance.now() - startedAt)));

    const stage = stages[event.stage];
    stage.classList.add('is-active');
    if (!reducedMotion) moveSimulationDot(stage);

    const line = document.createElement('div');
    line.textContent = event.line;
    simulationLines.append(line);
    simulationConsole.classList.add('has-output');
    simulationEmpty.hidden = true;
    simulationConsole.scrollTop = simulationConsole.scrollHeight;
  }

  pipeline.classList.remove('is-running');
  pipeline.classList.add('is-complete');
  pipeline.classList.add('tooltips-hidden');
  simulateButton.disabled = false;
  simulateButton.textContent = '↻ Replay';
  simulateButton.setAttribute('aria-label', 'Replay simulated attack sequence; no network traffic will be generated');
});
