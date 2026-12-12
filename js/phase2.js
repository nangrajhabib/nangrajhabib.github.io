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

const simpleIconPaths = {
  Splunk: 'M23.348 11.911l-2.241-1.091v-.65L24 11.621v.593l-2.893 1.438v-.636zm-5.397 1.841h-.961v-5.31h.961v3.116h.102l1.28-1.481.723.31-1.23 1.316 1.453 1.809-.888.311-1.44-1.996zm-2.577-.002v-2.068a2.685 2.685 0 0 0-.026-.42.791.791 0 0 0-.09-.26c-.113-.202-.308-.304-.59-.304a.888.888 0 0 0-.461.113.673.673 0 0 0-.286.33 1.012 1.012 0 0 0-.07.263c-.012.13-.019.262-.017.395v1.95h-.961v-3.614h.961l.002.485c.185-.2.373-.348.566-.437.192-.089.418-.134.673-.134.286 0 .527.058.721.177a1.016 1.016 0 0 1 .475.665 1.972 1.972 0 0 1 .054.448c.002.1.004.22.004.358v2.053zm-4.115.002l-.002-.485a1.783 1.783 0 0 1-.565.437 1.597 1.597 0 0 1-.674.135c-.285 0-.524-.057-.72-.17a.972.972 0 0 1-.425-.504.75.75 0 0 1-.054-.167 1.918 1.918 0 0 1-.033-.199 2.033 2.033 0 0 1-.017-.258 15.516 15.516 0 0 1-.005-.355V10.13h.956v2.07c-.003.141.006.282.026.42.015.092.045.18.09.26.113.204.308.306.59.306.36 0 .606-.15.74-.449.035-.082.06-.168.074-.257.017-.134.024-.269.022-.403v-1.95h.955v3.624zM7.184 8.44h.955v5.31h-.955zM5.759 11.9c0-.396-.08-.708-.24-.937a.759.759 0 0 0-.657-.345.804.804 0 0 0-.693.366c-.171.245-.256.574-.253.99 0 .405.084.723.25.957a.796.796 0 0 0 .69.347.685.685 0 0 0 .433-.135.985.985 0 0 0 .277-.34c.071-.14.121-.292.147-.448.03-.151.043-.3.046-.455m1.01-.036c.003.266-.04.532-.129.786-.082.23-.204.441-.364.626-.31.361-.764.567-1.24.563a1.67 1.67 0 0 1-.313-.028 1.041 1.041 0 0 1-.275-.098 1.33 1.33 0 0 1-.257-.178 2.379 2.379 0 0 1-.265-.268v2.293h-.929v-5.425h.93l.004.529c.169-.212.353-.368.55-.468.197-.1.426-.15.688-.147a1.509 1.509 0 0 1 1.156.507c.148.166.259.361.33.571.08.236.12.485.115.737m-4.21.89a.946.946 0 0 1-.102.441 1.007 1.007 0 0 1-.282.345c-.13.1-.275.173-.43.22a1.8 1.8 0 0 1-.546.08 1.985 1.985 0 0 1-.637-.097 1.964 1.964 0 0 1-.563-.32l.312-.505c.15.126.284.217.405.275.115.057.24.087.368.087a.557.557 0 0 0 .373-.12.396.396 0 0 0 .14-.322.475.475 0 0 0-.12-.318 1.306 1.306 0 0 0-.187-.173 9.231 9.231 0 0 0-.308-.232 6.787 6.787 0 0 1-.281-.21 2.11 2.11 0 0 1-.252-.232 1.039 1.039 0 0 1-.18-.275.826.826 0 0 1-.069-.347.893.893 0 0 1 .094-.409.935.935 0 0 1 .255-.314 1.22 1.22 0 0 1 .39-.203c.16-.05.327-.074.494-.072.184 0 .368.026.545.076.174.05.338.123.488.219l-.282.454a1.05 1.05 0 0 0-.608-.201.504.504 0 0 0-.323.102.307.307 0 0 0-.126.253c0 .098.041.193.113.26.074.078.203.186.385.325.185.136.336.253.457.355.104.085.202.182.286.286.065.08.115.173.145.273a.808.808 0 0 1 .046.299Z',
  'Kali Linux': 'M12.778 5.943s-1.97-.13-5.327.92c-3.42 1.07-5.36 2.587-5.36 2.587s5.098-2.847 10.852-3.008zm7.351 3.095l.257-.017s-1.468-1.78-4.278-2.648c1.58.642 2.954 1.493 4.021 2.665zm.42.74c.039-.068.166.217.263.337.004.024.01.039-.045.027-.005-.025-.013-.032-.013-.032s-.135-.08-.177-.137c-.041-.057-.049-.157-.028-.195zm3.448 8.479s.312-3.578-5.31-4.403a18.277 18.277 0 0 0-2.524-.187c-4.506.06-4.67-5.197-1.275-5.462 1.407-.116 3.087.643 4.73 1.408-.007.204.002.385.136.552.134.168.648.35.813.445.164.094.691.43 1.014.85.07-.131.654-.512.654-.512s-.14.003-.465-.119c-.326-.122-.713-.49-.722-.511-.01-.022-.015-.055.06-.07.059-.049-.072-.207-.13-.265-.058-.058-.445-.716-.454-.73-.009-.016-.012-.031-.04-.05-.085-.027-.46.04-.46.04s-.575-.283-.774-.893c.003.107-.099.224 0 .469-.3-.127-.558-.344-.762-.88-.12.305 0 .499 0 .499s-.707-.198-.82-.85c-.124.293 0 .469 0 .469s-1.153-.602-3.069-.61c-1.283-.118-1.55-2.374-1.43-2.754 0 0-1.85-.975-5.493-1.406-3.642-.43-6.628-.065-6.628-.065s6.45-.31 11.617 1.783c.176.785.704 2.094.989 2.723-.815.563-1.733 1.092-1.876 2.97-.143 1.878 1.472 3.53 3.474 3.58 1.9.102 3.214.116 4.806.942 1.52.84 2.766 3.4 2.89 5.703.132-1.709-.509-5.383-3.5-6.498 4.181.732 4.549 3.832 4.549 3.832zM12.68 5.663l-.15-.485s-2.484-.441-5.822-.204C3.37 5.211 0 6.38 0 6.38s6.896-1.735 12.68-.717Z',
  'Burp Suite': 'M11.063 3.357h1.874v2.756L10.41 9.2h2.527v3.748h4.579l-4.578 5.592v2.104h-1.876v-2.758l2.528-3.086h-2.527V11.05h-4.58l4.58-5.592Z'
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

const addSimpleIcon = (slug, mark, loaded, name) => {
  if (name === 'Splunk') {
    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const tile = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    const glyph = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    icon.classList.add('skill-svg-icon');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('fill', 'none');
    icon.setAttribute('aria-hidden', 'true');
    tile.setAttribute('x', '1');
    tile.setAttribute('y', '1');
    tile.setAttribute('width', '22');
    tile.setAttribute('height', '22');
    tile.setAttribute('rx', '5');
    tile.setAttribute('fill', 'currentColor');
    glyph.setAttribute('d', 'M9 7l6 5-6 5');
    glyph.setAttribute('fill', 'none');
    glyph.setAttribute('stroke', 'var(--bg)');
    glyph.setAttribute('stroke-width', '2.5');
    glyph.setAttribute('stroke-linecap', 'round');
    glyph.setAttribute('stroke-linejoin', 'round');
    icon.append(tile, glyph);
    mark.append(icon);
    mark.classList.add('has-icon');
    return;
  }

  if (simpleIconPaths[name]) {
    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    icon.classList.add('skill-svg-icon');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('fill', 'currentColor');
    icon.setAttribute('aria-hidden', 'true');
    path.setAttribute('d', simpleIconPaths[name]);
    icon.append(path);
    mark.append(icon);
    mark.classList.add('has-icon');
    return;
  }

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
  mark.className = 'logo-box';
  mark.setAttribute('aria-hidden', 'true');
  const fallback = document.createElement('span');
  fallback.className = 'skill-fallback';
  fallback.append(lineSvg(name));
  mark.append(fallback);
  tile.append(mark);

  const slug = simpleIconSlugs[name];
  if (slug) {
    addSimpleIcon(slug, mark, {count: 0, total: 1}, name);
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
const projectCopy = required('#projects .project > div:first-child');
const simColumn = required('.sim-column');

const positionSimulationConsole = () => {
  const destination = window.matchMedia('(max-width: 980px)').matches ? simColumn : projectCopy;
  if (simulationConsole.parentElement !== destination) destination.append(simulationConsole);
};

positionSimulationConsole();
window.addEventListener('resize', positionSimulationConsole, {passive: true});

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
  simulationConsole.classList.add('has-output');
  simulationEmpty.hidden = true;
  const startLine = document.createElement('div');
  startLine.textContent = 'Simulation started — no network traffic generated.';
  simulationLines.append(startLine);

  const startedAt = performance.now();
  for (const event of simulationEvents) {
    await wait(Math.max(0, event.at - (performance.now() - startedAt)));

    const stage = stages[event.stage];
    stage.classList.add('is-active');
    if (!reducedMotion) moveSimulationDot(stage);

    const line = document.createElement('div');
    line.textContent = event.line;
    simulationLines.append(line);
    simulationConsole.scrollTop = simulationConsole.scrollHeight;
  }

  pipeline.classList.remove('is-running');
  pipeline.classList.add('is-complete');
  pipeline.classList.add('tooltips-hidden');
  simulateButton.disabled = false;
  simulateButton.textContent = '↻ Replay';
  simulateButton.setAttribute('aria-label', 'Replay simulated attack sequence; no network traffic will be generated');
});
